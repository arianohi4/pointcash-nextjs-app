import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cashoutHistory, mockUser, offerHistory } from "@/lib/data";
import { Edit, Gift, Wallet } from "lucide-react";

export default function ProfilePage() {
  const xpForNextLevel = 15000;
  const currentXp = (mockUser.points % xpForNextLevel);
  const progressPercentage = (currentXp / xpForNextLevel) * 100;

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 border-4 border-primary/20">
              <AvatarImage src={mockUser.avatar} alt={mockUser.name} />
              <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl">{mockUser.name}</CardTitle>
              <CardDescription>Joined on {new Date(mockUser.joinDate).toLocaleDateString()}</CardDescription>
              <div className="mt-2 text-2xl font-bold text-accent">
                {mockUser.points.toLocaleString()} PC
              </div>
            </div>
          </div>
          <Button variant="outline" className="w-full sm:w-auto">
            <Edit className="mr-2 h-4 w-4" />
            Edit Profile
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
                <span className="font-semibold">Level {mockUser.level}</span>
                <span className="text-muted-foreground text-sm">Level {mockUser.level + 1}</span>
            </div>
            <Progress value={progressPercentage} className="w-full" />
            <p className="text-center text-sm text-muted-foreground">{currentXp.toLocaleString()} / {xpForNextLevel.toLocaleString()} XP to next level</p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="offers" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
          <TabsTrigger value="offers">
            <Gift className="mr-2 h-4 w-4" />
            Offer History
          </TabsTrigger>
          <TabsTrigger value="cashouts">
            <Wallet className="mr-2 h-4 w-4" />
            Cashout History
          </TabsTrigger>
        </TabsList>
        <TabsContent value="offers">
          <Card>
            <CardHeader>
              <CardTitle>Offer History</CardTitle>
              <CardDescription>
                A log of all offers and surveys you've attempted.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead className="text-right">Points</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {offerHistory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium whitespace-nowrap">{item.item}</TableCell>
                      <TableCell className="text-right font-medium text-primary whitespace-nowrap">+{item.points.toLocaleString()}</TableCell>
                      <TableCell className="whitespace-nowrap">{item.date}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            item.status === 'Completed'
                              ? 'default'
                              : item.status === 'Pending'
                              ? 'secondary'
                              : 'destructive'
                          }
                          className={item.status === 'Completed' ? 'bg-green-500/20 text-green-700 border-green-500/30 hover:bg-green-500/30' : ''}
                        >
                          {item.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="cashouts">
           <Card>
            <CardHeader>
              <CardTitle>Cashout History</CardTitle>
              <CardDescription>
                Your record of all reward redemptions.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead className="text-right">Points</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cashoutHistory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium whitespace-nowrap">{item.item}</TableCell>
                      <TableCell className="text-right font-medium text-destructive whitespace-nowrap">-{item.points.toLocaleString()}</TableCell>
                      <TableCell className="whitespace-nowrap">{item.date}</TableCell>
                      <TableCell>
                         <Badge
                          variant={
                            item.status === 'Completed'
                              ? 'default'
                              : item.status === 'Pending'
                              ? 'secondary'
                              : 'destructive'
                          }
                           className={item.status === 'Completed' ? 'bg-green-500/20 text-green-700 border-green-500/30 hover:bg-green-500/30' : item.status === 'Rejected' ? 'bg-red-500/20 text-red-700 border-red-500/30 hover:bg-red-500/30' : 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30 hover:bg-yellow-500/30'}
                        >
                          {item.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
