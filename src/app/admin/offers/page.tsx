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
import { MoreHorizontal, PlusCircle, ArrowRight } from "lucide-react";
import { offerWalls } from "@/lib/data";
import { Switch } from "@/components/ui/switch";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuItem } from "@/components/ui/dropdown-menu";

export default function AdminOffersPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Offers & Providers</h1>
          <p className="text-muted-foreground">Manage your offer wall providers and special campaigns.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Provider
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Offerwall Providers</CardTitle>
          <CardDescription>
            Configure and manage your offerwall partners.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Provider</TableHead>
                <TableHead>Margin/Rate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Postback URL</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {offerWalls.map((wall) => (
                <TableRow key={wall.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                       <Image
                        src={wall.logoUrl}
                        alt={wall.name}
                        width={40}
                        height={40}
                        data-ai-hint={wall.dataAiHint}
                        className="rounded-md"
                      />
                      <span className="font-medium">{wall.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">80%</Badge>
                  </TableCell>
                   <TableCell>
                     <Switch defaultChecked={true} id={`status-${wall.id}`} />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <code className="text-xs text-muted-foreground truncate">
                        https://pointcash.com/api/postback/{wall.id.toLowerCase()}?user_id=...
                      </code>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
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
                        <DropdownMenuItem>View Leads</DropdownMenuItem>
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
