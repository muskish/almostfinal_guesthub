import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Hotel, Users, Ruler, IndianRupee, Star } from "lucide-react";

const GuestRooms = () => {
  const navigate = useNavigate();

  const rooms = useMemo(() => ([
    {
      id: "deluxe",
      name: "Deluxe Room",
      price: 1999,
      size: "28 m²",
      capacity: 2,
      rating: 4.5,
      perks: ["King Bed", "City View", "Free Wi‑Fi"],
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "executive",
      name: "Executive Suite",
      price: 3499,
      size: "45 m²",
      capacity: 3,
      rating: 4.7,
      perks: ["Separate Lounge", "Workspace", "Complimentary Breakfast"],
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop"
    },
    {
      id: "presidential",
      name: "Presidential Suite",
      price: 5999,
      size: "85 m²",
      capacity: 4,
      rating: 4.9,
      perks: ["Panoramic View", "Private Dining", "Butler Service"],
      image: "https://images.unsplash.com/photo-1560448075-bb4caa6c0f11?q=80&w=1200&auto=format&fit=crop"
    }
  ]), []);

  const handleChoose = (roomId) => {
    navigate("/booking", { state: { preselectedRoomType: roomId } });
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <Hotel className="h-10 w-10 text-primary mx-auto mb-3" />
        <h1 className="text-3xl font-bold mb-1">Choose Your Room</h1>
        <p className="text-muted-foreground">Browse available room types and continue to booking</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <Card key={room.id} className="overflow-hidden border-2 hover:shadow-lg transition-shadow">
            <div className="h-44 w-full overflow-hidden">
              <img
                src={room.image}
                alt={room.name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle>{room.name}</CardTitle>
                  <CardDescription className="mt-1 flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>{room.rating}</span>
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1 text-xl font-bold">
                    <IndianRupee className="h-5 w-5" />
                    <span>{room.price}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">per night</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="gap-1">
                  <Users className="h-3.5 w-3.5" /> {room.capacity} Guests
                </Badge>
                <Badge variant="secondary" className="gap-1">
                  <Ruler className="h-3.5 w-3.5" /> {room.size}
                </Badge>
                {room.perks.map((perk) => (
                  <Badge key={perk} variant="outline">{perk}</Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Button className="w-full" onClick={() => handleChoose(room.id)}>
                  Choose {room.name}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
};

export default GuestRooms;