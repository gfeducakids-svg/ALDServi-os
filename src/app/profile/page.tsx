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
  { id: "B001", service: "O Corte Dourado", date: "15/08/2024", status: "Próximo" },
  { id: "B002", service: "A Barba Soberana", date: "20/07/2024", status: "Concluído" },
  { id: "B003", service: "O Pacote do Imperador", date: "01/06/2024", status: "Concluído" },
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
            <Button variant="outline">Editar Perfil</Button>
            <Button variant="destructive">Sair</Button>
          </CardContent>
        </Card>

        <Card className="flex-1 border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Meus Agendamentos</CardTitle>
            <CardDescription>Seu histórico de agendamentos conosco.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Serviço</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockBookings.length > 0 ? mockBookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-medium">{booking.service}</TableCell>
                    <TableCell>{booking.date}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant={booking.status === 'Próximo' ? 'default' : 'secondary'}>
                        {booking.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground">
                      Você ainda não tem agendamentos.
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
