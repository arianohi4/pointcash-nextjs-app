import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { rewards } from "@/lib/data";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

export default function AdminRewardsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reward Management</h1>
          <p className="text-muted-foreground">
            Configure withdrawal methods, stock, and fees.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Reward
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Cashout Methods</CardTitle>
          <CardDescription>
            Manage all available rewards for users to redeem.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reward</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Points Cost</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Fee</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rewards.map((reward) => (
                <TableRow key={reward.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={reward.imageUrl}
                        alt={reward.name}
                        width={40}
                        height={40}
                        data-ai-hint={reward.dataAiHint}
                        className="rounded-md"
                      />
                      <span className="font-medium">{reward.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{reward.category}</Badge>
                  </TableCell>
                  <TableCell className="font-semibold">
                    {reward.points.toLocaleString()} PC
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        reward.stock === "In Stock"
                          ? "default"
                          : "destructive"
                      }
                      className={reward.stock === 'In Stock' ? "bg-green-500/20 text-green-700 border-green-500/30 hover:bg-green-500/30" : ""}
                    >
                      {reward.stock}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {reward.fee ? `${reward.fee}%` : "N/A"}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Manage Stock</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
