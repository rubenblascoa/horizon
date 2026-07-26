import { Button } from "@/components/ui/button";

export default function MarketingPage() {
  return (
    <div className="container relative pb-10 pt-20 md:pt-32 lg:pt-40">
      <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center">
        <h1 className="text-3xl font-extrabold leading-tight tracking-tighter md:text-5xl lg:text-6xl lg:leading-[1.1]">
          Predict and prevent burnout before it happens.
        </h1>
        <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
          Horizon connects with your health and work data to give you real-time insights into your energy levels. Never hit the wall again.
        </p>
        <div className="flex w-full items-center justify-center space-x-4 py-4 md:pb-10">
          <Button size="lg" className="rounded-full">Get Started</Button>
          <Button size="lg" variant="outline" className="rounded-full">Learn More</Button>
        </div>
      </div>
    </div>
  );
}
