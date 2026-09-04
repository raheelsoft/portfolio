import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Play, X } from "lucide-react";
import { useState } from "react";

interface VideoIntroProps {
  youtubeUrl: string;
  title?: string;
}

function getVideoId(url: string) {
  if (!url || typeof url !== "string") return null;
  const match = url.match(
    /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/,
  );
  return match && match[2].length === 11 ? match[2] : null;
}

export default function VideoIntro({
  youtubeUrl,
  title = "Introduction",
}: VideoIntroProps) {
  const [open, setOpen] = useState(false);
  const videoId = getVideoId(youtubeUrl);
  if (!videoId) return null;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="group fixed bottom-6 right-6 z-40 inline-flex h-11 items-center gap-2.5 rounded-full border border-hairline bg-background/90 pl-3 pr-4 text-sm font-medium text-foreground shadow-sm backdrop-blur-xl transition-colors hover:border-foreground/30"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Play className="h-3 w-3 translate-x-px fill-current" />
        </span>
        Watch intro
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-full max-w-3xl overflow-hidden rounded-lg border border-hairline bg-background p-0">
          <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
            <DialogTitle className="font-mono text-eyebrow uppercase text-muted-foreground">
              {title}
            </DialogTitle>
            <DialogPrimitive.Close
              aria-label="Close"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </DialogPrimitive.Close>
          </div>

          <div className="aspect-video w-full bg-black">
            {open && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                title={title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
