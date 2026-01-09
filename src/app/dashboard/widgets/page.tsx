'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ArrowLeft,
  Bot,
  Clock,
  Columns,
  DollarSign,
  EyeOff,
  FileUp,
  Image as ImageIcon,
  Music,
  Type,
  Palette,
  CaseSensitive,
  Save,
  Gift,
  Copy,
  Check,
  ClipboardCheck,
} from 'lucide-react';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { cn, formatCurrency } from '@/lib/utils';
import Image from 'next/image';
import { Textarea } from '@/components/ui/textarea';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useCallback, Suspense } from 'react';
import { useToast } from '@/hooks/use-toast';

const settings = [
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'Text-to-Speech',
    description: 'Enable TTS to read out donation messages on stream.',
    control: <Switch id="tts-switch" />,
    color: 'border-primary/20 hover:border-primary/50',
  },
  {
    icon: <EyeOff className="h-8 w-8 text-accent" />,
    title: 'NSFW Filter',
    description: 'Automatically hide messages with inappropriate content.',
    control: <Switch id="nsfw-switch" defaultChecked />,
    color: 'border-accent/20 hover:border-accent/50',
  },
  {
    icon: <Clock className="h-8 w-8 text-secondary" />,
    title: 'Message Duration',
    description: 'How long messages stay on screen.',
    control: (
      <div className="relative w-full">
        <Input
          type="number"
          placeholder="10"
          className="w-full pl-4 pr-16 text-right"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
          Seconds
        </span>
      </div>
    ),
    color: 'border-secondary/20 hover:border-secondary/50',
  },
  {
    icon: <DollarSign className="h-8 w-8 text-primary" />,
    title: 'Minimum Donation',
    description: 'Minimum amount to trigger an alert.',
    control: (
      <div className="relative w-full">
        <Input
          type="number"
          placeholder="10.000"
          className="w-full pl-10 pr-4 text-right"
        />
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
          Rp
        </span>
      </div>
    ),
    color: 'border-primary/20 hover:border-primary/50',
  },
];

const alertSettings = [
  {
    icon: <ImageIcon className="h-5 w-5" />,
    title: 'Image/GIF',
    description: 'Upload your custom alert image or GIF.',
    control: (
      <Button variant="outline" className="w-full">
        <FileUp className="mr-2 h-4 w-4" />
        Upload File
      </Button>
    ),
    color: 'primary',
  },
  {
    icon: <Music className="h-5 w-5" />,
    title: 'Alert Sound',
    description: 'Upload a custom sound for your alerts.',
    control: (
      <Button variant="outline" className="w-full">
        <FileUp className="mr-2 h-4 w-4" />
        Upload Sound
      </Button>
    ),
    color: 'secondary',
  },
  {
    icon: <Type className="h-5 w-5" />,
    title: 'Message Template',
    description:
      'Customize the donation message text. Use {name} and {amount}.',
    control: <Textarea placeholder="{name} just donated {amount}!" />,
    color: 'accent',
  },
  {
    icon: <Palette className="h-5 w-5" />,
    title: 'Highlighted Color',
    description: "Color for the donor's name and amount.",
    control: (
      <div className="relative w-full">
        <Input
          type="text"
          placeholder="#8B5CF6"
          className="w-full pl-10"
          pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
        />
        <span
          className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 rounded-sm border"
          style={{ backgroundColor: '#8B5CF6' }}
        />
      </div>
    ),
    color: 'primary',
  },
  {
    icon: <Palette className="h-5 w-5" />,
    title: 'Message Color',
    description: 'The color of the main donation message text.',
    control: (
      <div className="relative w-full">
        <Input
          type="text"
          placeholder="#FFFFFF"
          className="w-full pl-10"
          pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
        />
        <span
          className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 rounded-sm border"
          style={{ backgroundColor: '#FFFFFF' }}
        />
      </div>
    ),
    color: 'secondary',
  },
  {
    icon: <Palette className="h-5 w-5" />,
    title: 'Background Color',
    description: 'The background color of the alert box.',
    control: (
      <div className="relative w-full">
        <Input
          type="text"
          placeholder="rgba(0, 0, 0, 0.3)"
          className="w-full pl-10"
        />
        <span
          className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 rounded-sm border"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.3)' }}
        />
      </div>
    ),
    color: 'accent',
  },
];

const qrSettings = [
  {
    icon: <Palette className="h-5 w-5" />,
    title: 'QR Code Color',
    description: "Choose a color that matches your stream's branding.",
    control: (
      <div className="relative w-full">
        <Input
          type="text"
          placeholder="#7C3AED"
          className="w-full pl-10"
          pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
        />
        <span
          className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 rounded-sm border"
          style={{ backgroundColor: '#7C3AED' }}
        />
      </div>
    ),
    color: 'primary',
  },
  {
    icon: <Palette className="h-5 w-5" />,
    title: 'QR Code Background Color',
    description: 'Choose a background color for the QR code.',
    control: (
      <div className="relative w-full">
        <Input
          type="text"
          placeholder="#FFFFFF"
          className="w-full pl-10"
          pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
        />
        <span
          className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 rounded-sm border"
          style={{ backgroundColor: '#FFFFFF' }}
        />
      </div>
    ),
    color: 'secondary',
  },
  {
    icon: <CaseSensitive className="h-5 w-5" />,
    title: 'Description Text',
    description: 'Add a call-to-action or a thank you message.',
    control: <Input type="text" placeholder="Scan to support the stream!" />,
    color: 'accent',
  },
  {
    icon: <Palette className="h-5 w-5" />,
    title: 'Description Color',
    description: 'Make your description text stand out.',
    control: (
      <div className="relative w-full">
        <Input
          type="text"
          placeholder="#FFFFFF"
          className="w-full pl-10"
          pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
        />
        <span
          className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 rounded-sm border"
          style={{ backgroundColor: '#FFFFFF' }}
        />
      </div>
    ),
    color: 'primary',
  },
  {
    icon: <Palette className="h-5 w-5" />,
    title: 'Description Background Color',
    description:
      'Set a background for the description text. Use RGBA for transparency.',
    control: (
      <div className="relative w-full">
        <Input
          type="text"
          placeholder="rgba(0, 0, 0, 0.5)"
          className="w-full pl-10"
        />
        <span
          className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 rounded-sm border"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        />
      </div>
    ),
    color: 'secondary',
  },
];

const tabsConfig = {
  general:
    'data-[state=active]:bg-primary/90 data-[state=active]:shadow-primary/30',
  qr: 'data-[state=active]:bg-secondary/90 data-[state=active]:shadow-secondary/30',
  alerts:
    'data-[state=active]:bg-accent/90 data-[state=active]:shadow-accent/30',
};

function WidgetsContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab') || 'general';
  const { toast } = useToast();

  const qrWidgetUrl = 'https://sesen.stream/widget/qr?key=YOUR_API_KEY';
  const alertsWidgetUrl = 'https://sesen.stream/widget/alerts?key=YOUR_API_KEY';

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
      description: 'The widget URL has been copied to your clipboard.',
    });
  };

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      return params.toString();
    },
    [searchParams]
  );

  const handleTabChange = (value: string) => {
    router.replace(`${pathname}?${createQueryString('tab', value)}`);
  };

  return (
    <div className="grid gap-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Dashboard</span>
          </Link>
        </Button>
        <div>
          <h1 className="text-4xl font-extrabold font-headline tracking-tight text-foreground">
            <span className="relative inline-block">
              Widgets
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 160 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 10C24.4628 3.93019 90.509 -3.03816 158 6.5"
                  stroke="hsl(var(--secondary))"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="text-muted-foreground">
            Configure your on-stream alerts and overlays.
          </p>
        </div>
      </div>

      <Tabs value={tab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-5 p-1 bg-card/80 backdrop-blur-sm border border-white/20 shadow-lg h-auto rounded-lg">
          <TabsTrigger
            value="general"
            className={cn('py-2.5', tabsConfig.general)}
          >
            General Settings
          </TabsTrigger>
          <TabsTrigger value="qr" className={cn('py-2.5', tabsConfig.qr)}>
            QR Code
          </TabsTrigger>
          <TabsTrigger
            value="alerts"
            className={cn('py-2.5', tabsConfig.alerts)}
          >
            Alerts & Messages
          </TabsTrigger>
          <TabsTrigger
            value="clipper"
            disabled
            className="relative flex items-center gap-2 py-2.5 cursor-not-allowed opacity-50"
          >
            Clipper
            <span className="ml-1 inline-block animate-pulse rounded-md bg-gradient-to-r from-primary to-accent px-2 py-1 text-xs font-bold text-primary-foreground">
              Soon
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="goal"
            disabled
            className="relative flex items-center gap-2 py-2.5 cursor-not-allowed opacity-50"
          >
            Donation Goal
            <span className="ml-1 inline-block animate-pulse rounded-md bg-gradient-to-r from-secondary to-accent px-2 py-1 text-xs font-bold text-primary-foreground">
              Soon
            </span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card className="bg-card/80 backdrop-blur-sm border border-white/20 shadow-lg mt-4 overflow-hidden">
            <CardHeader>
              <CardTitle className="font-headline">
                General Widget Settings
              </CardTitle>
              <CardDescription>
                Global settings that apply to all widgets unless overridden.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {settings.map((setting) => (
                  <div
                    key={setting.title}
                    className={cn(
                      'flex flex-col justify-between gap-4 rounded-lg border bg-background/50 p-6 transition-all',
                      setting.color
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-bold font-headline">
                          {setting.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {setting.description}
                        </p>
                      </div>
                      {setting.icon}
                    </div>
                    <div className="mt-auto">{setting.control}</div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="qr">
          <Card className="bg-card/80 backdrop-blur-sm border border-white/20 shadow-lg mt-4">
            <CardHeader>
              <CardTitle className="font-headline">QR Code Widget</CardTitle>
              <CardDescription>
                Display a QR code on stream for easy mobile donations.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="qr-widget-url">Widget URL</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="qr-widget-url"
                    type="text"
                    readOnly
                    value={qrWidgetUrl}
                    className="bg-muted"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleCopy(qrWidgetUrl)}
                  >
                    <Copy className="h-4 w-4" />
                    <span className="sr-only">Copy QR Widget URL</span>
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="flex flex-col gap-4">
                  <h3 className="font-headline text-lg font-semibold">
                    Live Preview
                  </h3>
                  <div className="relative flex aspect-video w-full flex-col items-center justify-center rounded-lg border-2 border-dashed bg-background/50 p-4">
                    <Image
                      src="https://placehold.co/600x400.png"
                      alt="Stream Preview Background"
                      layout="fill"
                      objectFit="cover"
                      className="rounded-lg opacity-50"
                      data-ai-hint="gameplay screenshot"
                    />
                    <div className="z-10 flex flex-col items-center gap-4 text-center">
                      <div
                        className="bg-white p-2 rounded-md"
                        style={{ backgroundColor: 'white' }}
                      >
                        <Image
                          src="https://placehold.co/200x200.png"
                          alt="QR Code Preview"
                          width={128}
                          height={128}
                          data-ai-hint="qr code"
                        />
                      </div>
                      <p
                        className="font-semibold text-white px-2 py-1 rounded-md"
                        style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
                      >
                        Scan to support the stream!
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-6">
                  {qrSettings.map((setting) => (
                    <div key={setting.title} className="flex items-start gap-4">
                      <div
                        className={cn(
                          'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg',
                          setting.color === 'primary' &&
                            'bg-primary/10 text-primary',
                          setting.color === 'secondary' &&
                            'bg-secondary/10 text-secondary',
                          setting.color === 'accent' &&
                            'bg-accent/10 text-accent'
                        )}
                      >
                        {setting.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold font-headline">
                          {setting.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {setting.description}
                        </p>
                        <div className="mt-2">{setting.control}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="alerts">
          <Card className="bg-card/80 backdrop-blur-sm border border-white/20 shadow-lg mt-4">
            <CardHeader>
              <CardTitle className="font-headline">
                Alerts & Messages Customization
              </CardTitle>
              <CardDescription>
                Personalize the look and feel of your on-stream notifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="alert-widget-url">Widget URL</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="alert-widget-url"
                    type="text"
                    readOnly
                    value={alertsWidgetUrl}
                    className="bg-muted"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleCopy(alertsWidgetUrl)}
                  >
                    <Copy className="h-4 w-4" />
                    <span className="sr-only">Copy Alert Widget URL</span>
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {/* Live Preview Section */}
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-headline text-lg font-semibold">
                      Live Preview
                    </h3>
                    <Button variant="outline">Test Alert</Button>
                  </div>
                  <div className="relative flex aspect-video w-full items-center justify-center rounded-lg border-2 border-dashed bg-background/50 p-4 overflow-hidden">
                    <Image
                      src="https://placehold.co/600x400.png"
                      alt="Stream Preview Background"
                      layout="fill"
                      objectFit="cover"
                      className="rounded-lg opacity-50"
                      data-ai-hint="gameplay screenshot"
                    />
                    <div
                      className="z-10 flex flex-col items-center justify-center gap-2 rounded-lg border border-white/10 p-6 text-center shadow-2xl backdrop-blur-md animate-in fade-in-0 slide-in-from-bottom-4 duration-500"
                      style={{ backgroundColor: 'rgba(0, 0, 0, 0.3)' }}
                    >
                      <div className="flex items-center gap-2 text-2xl font-bold">
                        <Gift
                          className="h-6 w-6"
                          style={{ color: '#8B5CF6' }}
                        />
                        <span style={{ color: '#8B5CF6' }}>Sesen</span>
                        <span style={{ color: '#FFFFFF' }}>donated</span>
                        <span style={{ color: '#8B5CF6' }}>Rp 100K!</span>
                      </div>
                      <p
                        className="text-lg"
                        style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                      >
                        Thanks for the support!
                      </p>
                    </div>
                  </div>
                </div>

                {/* Settings Section */}
                <div className="flex flex-col gap-6">
                  {alertSettings.map((setting) => (
                    <div key={setting.title} className="flex items-start gap-4">
                      <div
                        className={cn(
                          'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg',
                          setting.color === 'primary' &&
                            'bg-primary/10 text-primary',
                          setting.color === 'secondary' &&
                            'bg-secondary/10 text-secondary',
                          setting.color === 'accent' &&
                            'bg-accent/10 text-accent'
                        )}
                      >
                        {setting.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold font-headline">
                          {setting.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {setting.description}
                        </p>
                        <div className="mt-2">{setting.control}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="clipper">
          <Card className="bg-card/80 backdrop-blur-sm border border-white/20 shadow-lg mt-4">
            <CardHeader>
              <CardTitle className="font-headline">Clipper Widget</CardTitle>
              <CardDescription>
                Allow viewers to pay to clip moments from your stream or other
                short-form video platforms.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center text-muted-foreground py-24">
                <p>Clipper settings will be available here.</p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="goal">
          <Card className="bg-card/80 backdrop-blur-sm border border-white/20 shadow-lg mt-4">
            <CardHeader>
              <CardTitle className="font-headline">
                Donation Goal Widget
              </CardTitle>
              <CardDescription>
                Set up a goal bar to show support progress to your viewers.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center text-muted-foreground py-24">
                <p>Configure your donation goal widget here.</p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function WidgetsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          Loading...
        </div>
      }
    >
      <WidgetsContent />
    </Suspense>
  );
}
