import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Reveal, Section, SectionHeading } from "@/components/ui/section";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, RequestParams } from "@/lib/queryClient";
import { fieldClass, labelClass } from "@/lib/utils";
import {
  ArrowUpRight,
  Check,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { ContactFormValues, PersonalInfo, SocialLinks } from "../types";

export default function Contact({
  personalInfo,
  socialLinks,
}: {
  personalInfo: PersonalInfo;
  socialLinks: SocialLinks[];
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const { toast } = useToast();
  const form = useForm<ContactFormValues>({
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const linkedinUrl = useMemo(
    () => socialLinks?.find((s) => s?.name === "linkedin")?.link,
    [socialLinks],
  );

  async function onSubmit(data: ContactFormValues) {
    setIsSubmitting(true);
    try {
      await apiRequest({ method: "POST", url: "/api/contact", data } as RequestParams);
      toast({ title: "Message sent", description: "I'll get back to you shortly." });
      form.reset();
      setSent(true);
    } catch {
      toast({
        title: "Could not send",
        description: "Something went wrong. Please try again, or email me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const channels = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: `+${personalInfo?.countryCode} ${personalInfo.phone}`,
      href: `https://wa.me/${personalInfo?.countryCode}${personalInfo.phone?.replace(/\s+/g, "")}`,
    },
    ...(linkedinUrl
      ? [
          {
            icon: Linkedin,
            label: "LinkedIn",
            value: personalInfo.name,
            href: linkedinUrl,
          },
        ]
      : []),
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      href: null as string | null,
    },
  ];

  return (
    <Section id="contact">
      <SectionHeading
        id="contact"
        eyebrow="Contact"
        title="Let's build something"
        lede="Open to new roles, contract work and collaborations. Tell me what you are working on — I reply within 24 hours."
      />

      <div className="mt-4 grid gap-x-12 gap-y-12 md:grid-cols-12">
        {/* Channels */}
        <div className="md:col-span-5">
          <dl>
            {channels.map((channel, i) => (
              <Reveal
                key={channel.label}
                delay={i * 0.05}
                className="flex items-center gap-4 border-b border-hairline py-5 first:border-t"
              >
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded border border-hairline bg-surface text-primary">
                  <channel.icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <dt className={labelClass}>{channel.label}</dt>
                  <dd className="mt-1 truncate text-[15px] text-foreground">
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target={channel.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="link-underline"
                      >
                        {channel.value}
                        {channel.href.startsWith("http") && (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        )}
                      </a>
                    ) : (
                      channel.value
                    )}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        {/* Form */}
        <div className="md:col-span-7">
          <Reveal delay={0.1}>
            {sent ? (
              <div className="flex flex-col items-start rounded-lg border border-hairline bg-surface p-8">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-success/30 text-success">
                  <Check className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
                  Message sent
                </h3>
                <p className="measure mt-2 text-[15px] text-muted-foreground">
                  Thanks for reaching out — I'll come back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 inline-flex h-10 items-center rounded-md border border-hairline px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
                >
                  Send another
                </button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="name"
                      rules={{ required: "Name is required" }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className={labelClass}>Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your name"
                              autoComplete="name"
                              className={fieldClass}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      rules={{
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Enter a valid email address",
                        },
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className={labelClass}>Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="you@company.com"
                              autoComplete="email"
                              className={fieldClass}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="subject"
                    rules={{ required: "Subject is required" }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelClass}>Subject</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="What is this about?"
                            className={fieldClass}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    rules={{ required: "Message is required" }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={labelClass}>Message</FormLabel>
                        <FormControl>
                          <Textarea
                            rows={6}
                            placeholder="A few lines about the project, the team and the timeline."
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
                    disabled={isSubmitting}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending
                      </>
                    ) : (
                      "Send message"
                    )}
                  </button>
                </form>
              </Form>
            )}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
