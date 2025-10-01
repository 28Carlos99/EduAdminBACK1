import { Request, Response } from "express";

// 🚀 Login hardcodeado
export const login = (req: Request, res: Response) => {
  const { username, password } = req.body;

  // Si pone admin/admin123 → entra como admin
  if (username === "admin" && password === "admin123") {
    return res.json({
      user: {
        id: 1,
        name: "Administrador",
        username: "admin",
        role: "admin",
        permissions: ["*"],
      },
    });
  }

  // Si pone student/student123 → entra como estudiante
  if (username === "student" && password === "student123") {
    return res.json({
      user: {
        id: 2,
        name: "Estudiante",
        username: "student",
        role: "student",
        permissions: [],
      },
    });
  }

  // Si pone cualquier otra cosa → igual lo dejamos entrar como "invitado"
  return res.json({
    user: {
      id: 999,
      name: "Invitado",
      username,
      role: "guest",
      permissions: [],
    },
  });
};

// 🚀 Register ficticio (devuelve lo que recibe)
export const register = (req: Request, res: Response) => {
  const { name, username, password, role } = req.body;

  return res.status(201).json({
    user: {
      id: Date.now(),
      name,
      username,
      role: role || "student",
      permissions: [],
    },
  });
};
