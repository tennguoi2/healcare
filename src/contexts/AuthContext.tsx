import { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "admin" | "receptionist" | "doctor";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<User | null>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<User | null> => {
    // Mock authentication - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Demo credentials
    const mockUsers: Record<string, User> = {
      "admin@clinic.com": { id: "1", name: "Admin User", email: "admin@clinic.com", role: "admin" },
      "receptionist@clinic.com": { id: "2", name: "Sarah Johnson", email: "receptionist@clinic.com", role: "receptionist" },
      "doctor@clinic.com": { id: "3", name: "Dr. Michael Chen", email: "doctor@clinic.com", role: "doctor" },
    };

    const foundUser = mockUsers[email];
    if (foundUser && password === "password123") {
      setUser(foundUser);
      return foundUser;
    }
    return null;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}