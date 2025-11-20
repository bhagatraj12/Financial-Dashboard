"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

// Utility to serialize numeric fields
const serializeTransaction = (obj) => {
  const serialized = { ...obj };
  if (obj.balance !== undefined) serialized.balance = Number(obj.balance);
  if (obj.amount !== undefined) serialized.amount = Number(obj.amount);
  return serialized;
};

// ✅ Create new account
export async function createAccount(data) {
  try {
    const user = await currentUser();
    if (!user) throw new Error("Unauthorized");

    const dbUser = await db.user.findUnique({
      where: { clerkUserId: user.id },
    });
    if (!dbUser) throw new Error("User not found");

    const balanceFloat = parseFloat(data.balance);
    if (isNaN(balanceFloat)) throw new Error("Invalid balance amount");

    const existingAccounts = await db.account.findMany({
      where: { userId: dbUser.id },
    });

    const shouldBeDefault =
      existingAccounts.length === 0 ? true : data.isDefault;

    if (shouldBeDefault) {
      await db.account.updateMany({
        where: { userId: dbUser.id, isDefault: true },
        data: { isDefault: false },
      });
    }

    const account = await db.account.create({
      data: {
        ...data,
        userId: dbUser.id,
        balance: balanceFloat,
        isDefault: shouldBeDefault,
      },
    });

    const serializedAccount = serializeTransaction(account);
    revalidatePath("/dashboard");
    return { success: true, data: serializedAccount };
  } catch (error) {
    console.error("Account creation error:", error);
    throw new Error(error.message);
  }
}

// ✅ Get user accounts
export async function getUserAccounts() {
  try {
    const user = await currentUser();
    if (!user) throw new Error("Unauthorized");

    const userWithAccounts = await db.user.findUnique({
      where: { clerkUserId: user.id },
      include: { accounts: { orderBy: { createdAt: "desc" } } },
    });

    if (!userWithAccounts) throw new Error("User not found");

    return userWithAccounts.accounts.map(serializeTransaction);
  } catch (error) {
    console.error("Error fetching user accounts:", error);
    throw error;
  }
}

// ✅ Get dashboard data
export async function getDashboardData() {
  try {
    const user = await currentUser();
    if (!user) throw new Error("Unauthorized");

    const dbUser = await db.user.findUnique({
      where: { clerkUserId: user.id },
      include: {
        accounts: {
          include: {
            transactions: { orderBy: { createdAt: "desc" }, take: 5 },
          },
        },
      },
    });

    if (!dbUser) throw new Error("User not found");

    const totalBalance = dbUser.accounts.reduce(
      (sum, acc) => sum + Number(acc.balance),
      0
    );

    return {
      accounts: dbUser.accounts.map(serializeTransaction),
      totalBalance,
      recentTransactions: dbUser.accounts.flatMap((acc) =>
        acc.transactions.map(serializeTransaction)
      ),
    };
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    throw error;
  }
}
