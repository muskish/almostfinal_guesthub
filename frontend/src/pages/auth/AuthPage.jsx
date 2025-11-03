import { useState } from "react";
import { useParams, Navigate, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/components/auth/AuthProvider";
import { Hotel } from "lucide-react";

const AuthPage = () => {
  const { mode } = useParams();
  const navigate = useNavigate();
  const { login, register, isAuthenticated, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("guest");
  
  const isLogin = mode === "login";

  if (isAuthenticated) {
    const role = user?.role || 'guest';
    const roleRoute = role === 'admin' ? '/admin/dashboard'
      : role === 'management' ? '/management/dashboard'
      : role === 'staff' ? '/staff/dashboard'
      : '/guest/dashboard';
    return <Navigate to={roleRoute} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = isLogin
        ? await login(email, password)
        : await register(email, password, name, role);

      if (result?.success) {
        const userRole = result.user?.role || 'guest';
        switch (userRole) {
          case 'admin':
            navigate('/admin/dashboard', { replace: true });
            break;
          case 'management':
            navigate('/management/dashboard', { replace: true });
            break;
          case 'staff':
            navigate('/staff/dashboard', { replace: true });
            break;
          default:
            navigate('/guest/dashboard', { replace: true });
        }
      }
    } catch (error) {
      console.error("Auth error:", error);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Hotel className="h-8 w-8 text-primary" />
          </div>
          <CardTitle>{isLogin ? "Welcome Back" : "Create Account"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="guest">Guest</option>
                  <option value="staff">Staff</option>
                  <option value="management">Management</option>
                </select>
              </div>
            )}
            
            <Button type="submit" className="w-full">
              {isLogin ? "Sign In" : "Create Account"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
};

export default AuthPage;