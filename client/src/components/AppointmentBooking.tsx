import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Reveal, Section, SectionHeading } from "@/components/ui/section";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, RequestParams } from "@/lib/queryClient";
import { cn, fieldClass, labelClass } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarDays, Check, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface TimeSlot {
  start: string;
  end: string;
}

interface AppointmentFormValues {
  name: string;
  email: string;
  subject: string;
  description: string;
  date: Date | undefined;
  timeSlot: TimeSlot | null;
}

export default function AppointmentBooking() {
  const [isLoading, setIsLoading] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
  const [visibleSlots, setVisibleSlots] = useState(8);
  const { toast } = useToast();

  const form = useForm<AppointmentFormValues>({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      description: "",
      date: undefined,
      timeSlot: null,
    },
  });

  const selectedDate = form.watch("date");

  const isToday = (date: Date | undefined) => {
    if (!date) return false;
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const formatTime = (iso: string) => format(new Date(iso), "h:mm a");

  const generateTimeSlots = (date: Date) => {
    const slots: TimeSlot[] = [];
    const base = new Date(date);
    base.setHours(0, 0, 0, 0);
    for (let h = 0; h < 24; h++) {
      for (let m = 0; m < 60; m += 30) {
        const start = new Date(base);
        start.setHours(h, m);
        const end = new Date(start);
        end.setMinutes(end.getMinutes() + 30);
        if (isToday(date) && start <= new Date()) continue;
        slots.push({ start: start.toISOString(), end: end.toISOString() });
      }
    }
    setAvailableSlots(slots);
    setVisibleSlots(8);
  };

  const fetchAvailableSlots = async (date: Date) => {
    setIsLoading(true);
    setAvailableSlots([]);
    try {
      const res = await apiRequest({
        method: "GET",
        url: `/api/calendar/availability?date=${format(date, "yyyy-MM-dd")}`,
      } as RequestParams);
      const data = await res.json();
      if (data.availableSlots?.length) setAvailableSlots(data.availableSlots);
      else generateTimeSlots(date);
    } catch {
      generateTimeSlots(date);
    } finally {
      setIsLoading(false);
    }
  };

  const onDateChange = (date: Date | undefined) => {
    form.setValue("date", date);
    form.setValue("timeSlot", null);
    if (date) fetchAvailableSlots(date);
  };

  const onSubmit = async (data: AppointmentFormValues) => {
    if (!data.timeSlot) {
      toast({ title: "Pick a time slot first", variant: "destructive" });
      return;
    }
    setIsBooking(true);
    try {
      const res = await apiRequest({
        method: "POST",
        url: "/api/calendar/book",
        data: {
          name: data.name,
          email: data.email,
          subject: data.subject,
          description: data.description,
          startTime: data.timeSlot.start,
          endTime: data.timeSlot.end,
        },
      });
      if ((res as any).ok) {
        setBookingSuccess(true);
        toast({
          title: "Appointment booked",
          description: "Check your email for the confirmation.",
        });
        form.reset();
      } else throw new Error("Failed");
    } catch (e) {
      toast({
        title: "Booking failed",
        description: e instanceof Error ? e.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <Section id="book-appointment" tone="raised">
      <SectionHeading
        id="book-appointment"
        eyebrow="Calendar"
        title="Book a call"
        lede="Prefer to talk it through? Pick a slot that suits you and you'll get a calendar invite by email."
      />

      <div className="mt-4">
        {bookingSuccess ? (
          <Reveal className="flex max-w-lg flex-col items-start rounded-lg border border-hairline bg-surface p-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-success/30 text-success">
              <Check className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
              You're booked in
            </h3>
            <p className="measure mt-2 text-[15px] text-muted-foreground">
              A confirmation email with the meeting details is on its way.
            </p>
            <button
              onClick={() => setBookingSuccess(false)}
              className="mt-6 inline-flex h-10 items-center rounded-md border border-hairline px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
            >
              Book another
            </button>
          </Reveal>
        ) : (
          <Reveal>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="grid gap-x-12 gap-y-10 md:grid-cols-2"
              >
                {/* Date & time */}
                <div className="space-y-6">
                  <h3 className="font-mono text-eyebrow uppercase text-foreground">
                    01 — When
                  </h3>

                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className={labelClass}>Date</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <button
                                type="button"
                                className={cn(
                                  "inline-flex h-11 w-full items-center justify-between rounded-md border border-hairline bg-surface px-3.5 text-[15px] transition-colors hover:border-foreground/30",
                                  field.value ? "text-foreground" : "text-muted-foreground",
                                )}
                              >
                                {field.value ? format(field.value, "PPP") : "Pick a date"}
                                <CalendarDays className="h-4 w-4 text-muted-foreground" />
                              </button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent
                            align="start"
                            className="w-auto rounded-md border-hairline bg-popover p-0"
                          >
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={onDateChange}
                              disabled={(d) => {
                                const today = new Date();
                                today.setHours(0, 0, 0, 0);
                                return d < today;
                              }}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="timeSlot"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelClass}>Time</FormLabel>
                        <FormControl>
                          <div>
                            {isLoading ? (
                              <p className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Loading available times
                              </p>
                            ) : !selectedDate ? (
                              <p className="py-8 text-sm text-muted-foreground">
                                Choose a date to see open slots.
                              </p>
                            ) : availableSlots.length === 0 ? (
                              <p className="py-8 text-sm text-muted-foreground">
                                No slots available that day.
                              </p>
                            ) : (
                              <>
                                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                  {availableSlots.slice(0, visibleSlots).map((slot, i) => {
                                    const active = field.value?.start === slot.start;
                                    return (
                                      <button
                                        key={i}
                                        type="button"
                                        aria-pressed={active}
                                        onClick={() => form.setValue("timeSlot", slot)}
                                        className={cn(
                                          "h-10 rounded-md border font-mono text-xs transition-colors",
                                          active
                                            ? "border-primary bg-primary text-primary-foreground"
                                            : "border-hairline bg-surface text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                                        )}
                                      >
                                        {formatTime(slot.start)}
                                      </button>
                                    );
                                  })}
                                </div>
                                {availableSlots.length > visibleSlots && (
                                  <button
                                    type="button"
                                    onClick={() => setVisibleSlots((p) => p + 8)}
                                    className="mt-4 text-sm font-medium text-foreground transition-colors hover:text-primary"
                                  >
                                    Show more times
                                  </button>
                                )}
                              </>
                            )}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Details */}
                <div className="space-y-6">
                  <h3 className="font-mono text-eyebrow uppercase text-foreground">
                    02 — Who
                  </h3>

                  {(
                    [
                      {
                        name: "name",
                        label: "Name",
                        placeholder: "Your full name",
                        type: "text",
                        autoComplete: "name",
                        rules: { required: "Name is required" },
                      },
                      {
                        name: "email",
                        label: "Email",
                        placeholder: "you@company.com",
                        type: "email",
                        autoComplete: "email",
                        rules: {
                          required: "Email is required",
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Enter a valid email address",
                          },
                        },
                      },
                      {
                        name: "subject",
                        label: "Subject",
                        placeholder: "What should we cover?",
                        type: "text",
                        autoComplete: "off",
                        rules: { required: "Subject is required" },
                      },
                    ] as const
                  ).map(({ name, label, placeholder, type, autoComplete, rules }) => (
                    <FormField
                      key={name}
                      control={form.control}
                      name={name}
                      rules={rules}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className={labelClass}>{label}</FormLabel>
                          <FormControl>
                            <Input
                              type={type}
                              placeholder={placeholder}
                              autoComplete={autoComplete}
                              className={fieldClass}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelClass}>Notes (optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            rows={3}
                            placeholder="Anything I should read before we talk?"
                            className={`${fieldClass} h-auto resize-none py-3`}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <button
                    type="submit"
                    disabled={isBooking}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
                  >
                    {isBooking ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Booking
                      </>
                    ) : (
                      "Book appointment"
                    )}
                  </button>
                </div>
              </form>
            </Form>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
