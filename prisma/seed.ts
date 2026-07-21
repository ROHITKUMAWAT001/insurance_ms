import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Clear existing data
  await prisma.notification.deleteMany();
  await prisma.document.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.claim.deleteMany();
  await prisma.policy.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash("password123", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Rohit Malhotra",
      email: "admin@coverly.demo",
      password,
      role: "ADMIN",
      phone: "+91 90000 00001",
    },
  });

  const agent = await prisma.user.create({
    data: {
      name: "Vikram Shah",
      email: "agent@coverly.demo",
      password,
      role: "AGENT",
      phone: "+91 90000 00002",
    },
  });

  const agent2 = await prisma.user.create({
    data: {
      name: "Sana Qureshi",
      email: "agent2@coverly.demo",
      password,
      role: "AGENT",
      phone: "+91 90000 00003",
    },
  });

  const customer = await prisma.user.create({
    data: {
      name: "Ananya Rao",
      email: "customer@coverly.demo",
      password,
      role: "CUSTOMER",
      phone: "+91 90000 00004",
      address: "24 MG Road, Bengaluru, Karnataka",
      dob: new Date("1994-03-12"),
    },
  });

  const customers = [customer];
  const names = ["Meera Iyer", "Priya Nair", "Arjun Bedi", "Devansh Mehta", "Kabir Malhotra", "Ira Kapoor"];
  for (let i = 0; i < names.length; i++) {
    const c = await prisma.user.create({
      data: {
        name: names[i],
        email: `customer${i + 2}@coverly.demo`,
        password,
        role: "CUSTOMER",
        phone: `+91 90000 001${i}0`,
        address: `${10 + i} Park Street, ${["Mumbai", "Delhi", "Jaipur", "Pune", "Chennai", "Kolkata"][i]}`,
        dob: new Date(1985 + i, i, 10 + i),
      },
    });
    customers.push(c);
  }

  const policyTypes = ["HEALTH", "LIFE", "VEHICLE", "HOME", "TRAVEL"];
  const statuses = ["ACTIVE", "ACTIVE", "ACTIVE", "EXPIRED", "PENDING", "CANCELLED"];
  const titles: Record<string, string> = {
    HEALTH: "Family Health Shield",
    LIFE: "Secure Life Term Plan",
    VEHICLE: "Comprehensive Auto Cover",
    HOME: "Home Protect Plan",
    TRAVEL: "Global Travel Guard",
  };

  const policies = [];
  let policyCounter = 1;

  for (const cust of customers) {
    const numPolicies = 1 + Math.floor(Math.random() * 3);
    for (let j = 0; j < numPolicies; j++) {
      const type = policyTypes[Math.floor(Math.random() * policyTypes.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const startDate = new Date(2024, Math.floor(Math.random() * 12), 1);
      const endDate = new Date(startDate);
      endDate.setFullYear(endDate.getFullYear() + 1);
      const premium = 800 + Math.floor(Math.random() * 4000);
      const coverage = 100000 + Math.floor(Math.random() * 2000000);

      const policy = await prisma.policy.create({
        data: {
          policyNumber: `POL-2025-${(100000 + policyCounter).toString()}`,
          policyType: type,
          title: titles[type],
          description: `${titles[type]} covering the policyholder for a term of 12 months.`,
          premiumAmount: premium,
          coverageAmount: coverage,
          startDate,
          endDate,
          status,
          customerId: cust.id,
          agentId: Math.random() > 0.3 ? agent.id : agent2.id,
        },
      });
      policies.push(policy);
      policyCounter++;

      // Payments for this policy
      const numPayments = 2 + Math.floor(Math.random() * 3);
      for (let k = 0; k < numPayments; k++) {
        const dueDate = new Date(startDate);
        dueDate.setMonth(dueDate.getMonth() + k * 3);
        const paid = Math.random() > 0.3;
        await prisma.payment.create({
          data: {
            policyId: policy.id,
            amount: Math.round(premium / numPayments),
            dueDate,
            paymentDate: paid ? dueDate : new Date(),
            paymentStatus: paid ? "PAID" : dueDate < new Date() ? "OVERDUE" : "DUE",
            method: paid ? ["UPI", "Card", "Net Banking"][Math.floor(Math.random() * 3)] : undefined,
            transactionId: paid ? `TXN${Math.floor(Math.random() * 1000000)}` : undefined,
          },
        });
      }

      // Claims for some policies
      if (Math.random() > 0.4) {
        const claimStatuses = ["PENDING", "UNDER_REVIEW", "APPROVED", "REJECTED"];
        const claimStatus = claimStatuses[Math.floor(Math.random() * claimStatuses.length)];
        await prisma.claim.create({
          data: {
            claimNumber: `CLM-2025-${(200000 + policyCounter).toString()}`,
            policyId: policy.id,
            claimAmount: Math.round(coverage * (0.02 + Math.random() * 0.15)),
            reason: [
              "Hospitalisation due to viral infection",
              "Vehicle collision repair",
              "Home structural damage from monsoon flooding",
              "Trip cancellation due to medical emergency",
              "Accidental damage to insured item",
            ][Math.floor(Math.random() * 5)],
            description: "Supporting documents and bills attached for review.",
            status: claimStatus,
            submissionDate: new Date(startDate.getTime() + Math.random() * 1000 * 60 * 60 * 24 * 60),
            resolvedDate: claimStatus === "APPROVED" || claimStatus === "REJECTED" ? new Date() : null,
            remarks: claimStatus === "APPROVED" ? "Verified and approved after document review." : claimStatus === "REJECTED" ? "Insufficient documentation provided." : null,
            reviewedById: claimStatus !== "PENDING" ? agent.id : null,
          },
        });
      }

      // Documents
      await prisma.document.create({
        data: {
          customerId: cust.id,
          policyId: policy.id,
          fileName: `${policy.policyNumber}-policy-document.pdf`,
          fileType: "application/pdf",
          filePath: "/uploads/sample-policy.pdf",
          fileSize: 245000,
          category: "POLICY",
        },
      });
    }

    await prisma.document.create({
      data: {
        customerId: cust.id,
        fileName: `${cust.name.replace(/\s+/g, "-").toLowerCase()}-id-proof.pdf`,
        fileType: "application/pdf",
        filePath: "/uploads/sample-id.pdf",
        fileSize: 180000,
        category: "IDENTITY",
      },
    });

    await prisma.notification.create({
      data: {
        userId: cust.id,
        title: "Welcome to Coverly",
        message: "Your account is ready. Explore your policies and claims.",
        type: "success",
      },
    });
  }

  // Notifications for agent & admin
  await prisma.notification.create({
    data: { userId: agent.id, title: "New claims pending review", message: "You have claims awaiting verification.", type: "info" },
  });
  await prisma.notification.create({
    data: { userId: admin.id, title: "Monthly report ready", message: "Your business report for this month is ready to view.", type: "info" },
  });

  console.log("Seed complete:");
  console.log(`- Admin: admin@coverly.demo / password123`);
  console.log(`- Agent: agent@coverly.demo / password123`);
  console.log(`- Customer: customer@coverly.demo / password123`);
  console.log(`- Total customers: ${customers.length}`);
  console.log(`- Total policies: ${policies.length}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
