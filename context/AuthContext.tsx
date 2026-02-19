import { createContext, useState, useEffect, type ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type StoredUser = {
  name: string;
  email: string;
  password: string;
};

type User = {
  name: string;
  email: string;
};

export type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

const USERS_KEY = "users";
const CURRENT_USER_KEY = "current_user";

async function getStoredUsers(): Promise<StoredUser[]> {
  const data = await AsyncStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const stored = await AsyncStorage.getItem(CURRENT_USER_KEY);
        if (stored) {
          setUser(JSON.parse(stored));
        }
      } catch {
        // Silently fail — user will see login screen
      } finally {
        setIsLoading(false);
      }
    };
    loadUser();
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    const users = await getStoredUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (!found) {
      throw new Error("No account found with this email.");
    }
    if (found.password !== password) {
      throw new Error("Incorrect password.");
    }
    const currentUser: User = { name: found.name, email: found.email };
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
    setUser(currentUser);
  };

  const signup = async (
    name: string,
    email: string,
    password: string
  ): Promise<void> => {
    const users = await getStoredUsers();
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) {
      throw new Error("An account with this email already exists.");
    }
    const newUser: StoredUser = {
      name,
      email: email.toLowerCase(),
      password,
    };
    users.push(newUser);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    const currentUser: User = { name: newUser.name, email: newUser.email };
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
    setUser(currentUser);
  };

  const logout = async (): Promise<void> => {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
