
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Banknote, Landmark, PlusCircle, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatCurrencyCompact } from "@/lib/utils";

const payoutHistory = [
    { id: 'po_1', date: '2024-08-15', amount: 1500750, status: 'Completed', method: 'BCA account **** 1234' },
    { id: 'po_2', date: '2024-08-08', amount: 952000, status: 'Completed', method: 'BCA account **** 1234' },
    { id: 'po_3', date: '2024-07-31', amount: 2105000, status: 'Completed', method: 'BCA account **** 1234' },
];


export default function PayoutsPage() {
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
              Payouts
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 140 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 10C20.4628 3.93019 83.509 -3.03816 138 6.5"
                  stroke="hsl(var(--secondary))"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="text-muted-foreground">Manage your payout methods and view your history.</p>
        </div>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 lg:order-first">
             <Card className="bg-card/80 backdrop-blur-sm border-white/20 shadow-lg sticky top-28">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium font-headline">Current Balance</CardTitle>
                    <Banknote className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="text-4xl font-bold font-headline">{formatCurrencyCompact(2150500)}</div>
                    <p className="text-xs text-muted-foreground">
                        This is the total amount of donations you have received that is ready for the next payout.
                    </p>
                    <Button className="w-full">
                        Withdraw Now
                    </Button>
                </CardContent>
                <CardContent>
                    <div className="text-sm text-muted-foreground border-t pt-4">
                       <p className="font-semibold">Next Payout: <span className="text-foreground">September 1, 2024</span></p> 
                       <p>Payouts are processed automatically every week.</p>
                       <Link href="#" className="inline-flex items-center gap-1 text-primary hover:underline">
                           Learn more about payouts <ExternalLink className="h-3 w-3" />
                       </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2 space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                <CardTitle className="font-headline">Payout Method</CardTitle>
                <CardDescription>Manage the bank account where your donations will be sent.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Card className="border-dashed">
                        <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-primary/10 rounded-full">
                                    <Landmark className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <p className="font-bold">BCA (Bank Central Asia)</p>
                                    <p className="text-sm text-muted-foreground">Account ending in **** 1234</p>
                                </div>
                            </div>
                            <Button variant="outline">
                                Change
                            </Button>
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>
            <Card className="bg-card/80 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                <CardTitle className="font-headline">Payout History</CardTitle>
                <CardDescription>A record of all payouts that have been sent to your account.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Method</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {payoutHistory.map((payout) => (
                                <TableRow key={payout.id}>
                                    <TableCell>{payout.date}</TableCell>
                                    <TableCell className="font-medium">
                                        {formatCurrencyCompact(payout.amount)}
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={payout.status === 'Completed' ? 'secondary' : 'default'}>
                                            {payout.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right text-muted-foreground">{payout.method}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
