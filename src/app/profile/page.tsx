import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const mockUser = {
  name: "Alain Delon",
  email: "alain.d@example.com",
  avatarUrl: "https://picsum.photos/seed/user/100/100",
  initials: "AD",
}

const mockBookings = [
  { id: "B001", service: "The Gilded Cut", date: "2024-08-15", status: "Upcoming" },
  { id: "B002", service: "The Sovereign Shave", date: "2024-07-20", status: "Completed" },
  { id: "B003", service: "The Emperor's Package", date: "2024-06-01", status: "Completed" },
];

export default function ProfilePage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="flex flex-col md:flex-row items-start gap-8">
        <Card className="w-full md:w-80 border-primary/20">
          <CardHeader className="items-center text-center">
            <Avatar className="w-24 h-24 mb-4 border-2 border-primary">
              <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name} />
              <AvatarFallback className="text-3xl bg-muted">{mockUser.initials}</AvatarFallback>
            </Avatar>
            <CardTitle className="font-headline text-2xl">{mockUser.name}</CardTitle>
            <CardDescription>{mockUser.email}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <Button variant="outline">Edit Profile</Button>
            <Button variant="destructive">Logout</Button>
          </CardContent>
        </Card>

        <Card className="flex-1 border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">My Bookings</CardTitle>
            <CardDescription>Your history of appointments with us.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockBookings.length > 0 ? mockBookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-medium">{booking.service}</TableCell>
                    <TableCell>{booking.date}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant={booking.status === 'Upcoming' ? 'default' : 'secondary'}>
                        {booking.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground">
                      You have no bookings yet.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
