require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const Project = require("../models/Project");
const Task = require("../models/Task");
const Activity = require("../models/Activity");

const daysFromNow = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
};

const daysAgo = (days) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d;
};

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    await Promise.all([
      Activity.deleteMany({}),
      Task.deleteMany({}),
      Project.deleteMany({}),
      User.deleteMany({}),
    ]);
    console.log("Cleared existing data");

    const users = await User.create([
      {
        name: "Nikhil Admin",
        email: "admin@taskflow.com",
        password: "password123",
        role: "admin",
      },
      {
        name: "Rahul Sharma",
        email: "rahul@taskflow.com",
        password: "password123",
        role: "member",
      },
      {
        name: "Ananya Patel",
        email: "ananya@taskflow.com",
        password: "password123",
        role: "member",
      },
      {
        name: "Vikram Singh",
        email: "vikram@taskflow.com",
        password: "password123",
        role: "member",
      },
      {
        name: "Priya Nair",
        email: "priya@taskflow.com",
        password: "password123",
        role: "member",
      },
    ]);

    const [admin, rahul, ananya, vikram, priya] = users;
    const allMembers = users.map((u) => u._id);

    const ecommerce = await Project.create({
      title: "E-commerce Website",
      description:
        "Build a full-stack online store with product catalog, cart, checkout, and payment integration.",
      key: "ECOM",
      deadline: daysFromNow(30),
      priority: "high",
      members: allMembers,
      createdBy: admin._id,
    });

    const chatbot = await Project.create({
      title: "AI Chatbot",
      description:
        "Customer support chatbot with OpenAI integration, conversation history, and admin dashboard.",
      key: "CHAT",
      deadline: daysFromNow(21),
      priority: "medium",
      members: [admin._id, rahul._id, ananya._id, priya._id],
      createdBy: admin._id,
    });

    const mobile = await Project.create({
      title: "Mobile App",
      description:
        "React Native app for iOS and Android with push notifications and offline mode.",
      key: "MOBL",
      deadline: daysFromNow(45),
      priority: "medium",
      members: [admin._id, vikram._id, ananya._id],
      createdBy: admin._id,
    });

    const hrDashboard = await Project.create({
      title: "HR Dashboard",
      description:
        "Internal HR portal for leave management, payroll overview, and employee records.",
      key: "HRDB",
      deadline: daysFromNow(14),
      priority: "low",
      members: [admin._id, priya._id, vikram._id],
      createdBy: admin._id,
    });

    const ecommerceTasks = await Task.create([
      {
        title: "Design homepage mockups",
        description: "Figma designs for landing page, product grid, and mobile responsive layout.",
        status: "done",
        priority: "high",
        assignedTo: ananya._id,
        project: ecommerce._id,
        createdBy: admin._id,
        deadline: daysAgo(5),
        order: 0,
      },
      {
        title: "Setup authentication API",
        description: "JWT login, register, password hashing, protected routes.",
        status: "done",
        priority: "high",
        assignedTo: rahul._id,
        project: ecommerce._id,
        createdBy: admin._id,
        deadline: daysAgo(2),
        order: 1,
      },
      {
        title: "Create product catalog API",
        description: "CRUD endpoints for products with categories, images, and search.",
        status: "in_progress",
        priority: "high",
        assignedTo: rahul._id,
        project: ecommerce._id,
        createdBy: admin._id,
        deadline: daysFromNow(5),
        order: 0,
      },
      {
        title: "Build shopping cart page",
        description: "Cart state management, quantity updates, price calculations.",
        status: "in_progress",
        priority: "medium",
        assignedTo: vikram._id,
        project: ecommerce._id,
        createdBy: admin._id,
        deadline: daysFromNow(8),
        order: 1,
      },
      {
        title: "Payment gateway integration",
        description: "Stripe/Razorpay checkout flow with webhook handling.",
        status: "review",
        priority: "high",
        assignedTo: rahul._id,
        project: ecommerce._id,
        createdBy: admin._id,
        deadline: daysFromNow(10),
        order: 0,
      },
      {
        title: "Write API integration tests",
        description: "Unit and integration tests for cart and checkout endpoints.",
        status: "todo",
        priority: "medium",
        assignedTo: priya._id,
        project: ecommerce._id,
        createdBy: admin._id,
        deadline: daysFromNow(15),
        order: 0,
      },
      {
        title: "SEO and performance audit",
        description: "Lighthouse audit, meta tags, lazy loading images.",
        status: "todo",
        priority: "low",
        assignedTo: ananya._id,
        project: ecommerce._id,
        createdBy: admin._id,
        deadline: daysFromNow(20),
        order: 1,
      },
    ]);

    const chatbotTasks = await Task.create([
      {
        title: "Design conversation UI",
        description: "Chat bubble layout, typing indicators, message timestamps.",
        status: "done",
        priority: "medium",
        assignedTo: ananya._id,
        project: chatbot._id,
        createdBy: admin._id,
        deadline: daysAgo(3),
        order: 0,
      },
      {
        title: "OpenAI API integration",
        description: "Connect GPT-4 with system prompts and context window management.",
        status: "in_progress",
        priority: "high",
        assignedTo: rahul._id,
        project: chatbot._id,
        createdBy: admin._id,
        deadline: daysFromNow(4),
        order: 0,
      },
      {
        title: "Conversation history storage",
        description: "MongoDB schema for threads and messages with pagination.",
        status: "review",
        priority: "medium",
        assignedTo: priya._id,
        project: chatbot._id,
        createdBy: admin._id,
        deadline: daysFromNow(7),
        order: 0,
      },
      {
        title: "Admin analytics dashboard",
        description: "Usage stats, popular queries, response time metrics.",
        status: "todo",
        priority: "low",
        assignedTo: priya._id,
        project: chatbot._id,
        createdBy: admin._id,
        deadline: daysFromNow(12),
        order: 0,
      },
    ]);

    const mobileTasks = await Task.create([
      {
        title: "App navigation structure",
        description: "Bottom tabs, stack navigators, deep linking setup.",
        status: "in_progress",
        priority: "high",
        assignedTo: vikram._id,
        project: mobile._id,
        createdBy: admin._id,
        deadline: daysFromNow(6),
        order: 0,
      },
      {
        title: "Push notification service",
        description: "Firebase Cloud Messaging for order updates and promos.",
        status: "todo",
        priority: "medium",
        assignedTo: vikram._id,
        project: mobile._id,
        createdBy: admin._id,
        deadline: daysFromNow(18),
        order: 0,
      },
      {
        title: "Offline data sync",
        description: "Cache product list and cart with AsyncStorage.",
        status: "todo",
        priority: "medium",
        assignedTo: ananya._id,
        project: mobile._id,
        createdBy: admin._id,
        deadline: daysFromNow(25),
        order: 1,
      },
    ]);

    const hrTasks = await Task.create([
      {
        title: "Employee list module",
        description: "Table view with search, filters, and export to CSV.",
        status: "done",
        priority: "medium",
        assignedTo: priya._id,
        project: hrDashboard._id,
        createdBy: admin._id,
        deadline: daysAgo(1),
        order: 0,
      },
      {
        title: "Leave request workflow",
        description: "Apply leave, manager approval, calendar integration.",
        status: "in_progress",
        priority: "high",
        assignedTo: vikram._id,
        project: hrDashboard._id,
        createdBy: admin._id,
        deadline: daysFromNow(3),
        order: 0,
      },
      {
        title: "Payroll summary widgets",
        description: "Monthly salary overview charts for HR admins.",
        status: "todo",
        priority: "low",
        assignedTo: priya._id,
        project: hrDashboard._id,
        createdBy: admin._id,
        deadline: daysFromNow(10),
        order: 0,
      },
    ]);

    const paymentTask = ecommerceTasks.find((t) =>
      t.title.includes("Payment")
    );
    if (paymentTask) {
      paymentTask.comments.push(
        {
          user: rahul._id,
          message: "Stripe test keys configured. Webhook endpoint deployed.",
        },
        {
          user: admin._id,
          message: "@Rahul please add error handling for failed payments.",
        }
      );
      await paymentTask.save();
    }

    const authTask = ecommerceTasks.find((t) => t.title.includes("authentication"));
    if (authTask) {
      authTask.comments.push({
        user: priya._id,
        message: "Tested login flow — all passing on staging.",
      });
      await authTask.save();
    }

    const activities = [
      { user: admin._id, action: 'created project "E-commerce Website"', entityType: "project", entityId: ecommerce._id, project: ecommerce._id },
      { user: admin._id, action: 'created project "AI Chatbot"', entityType: "project", entityId: chatbot._id, project: chatbot._id },
      { user: rahul._id, action: 'moved "Setup authentication API" to done', entityType: "task", entityId: authTask?._id, project: ecommerce._id },
      { user: ananya._id, action: 'moved "Design homepage mockups" to done', entityType: "task", project: ecommerce._id },
      { user: rahul._id, action: 'moved "Create product catalog API" to in progress', entityType: "task", project: ecommerce._id },
      { user: vikram._id, action: 'moved "Build shopping cart page" to in progress', entityType: "task", project: ecommerce._id },
      { user: rahul._id, action: 'moved "Payment gateway integration" to review', entityType: "task", project: ecommerce._id },
      { user: priya._id, action: 'moved "Employee list module" to done', entityType: "task", project: hrDashboard._id },
      { user: rahul._id, action: 'moved "OpenAI API integration" to in progress', entityType: "task", project: chatbot._id },
      { user: vikram._id, action: 'moved "App navigation structure" to in progress', entityType: "task", project: mobile._id },
    ];

    const datedActivities = activities.map((a, i) => ({
      ...a,
      createdAt: daysAgo(6 - i),
      updatedAt: daysAgo(6 - i),
    }));

    await Activity.insertMany(datedActivities);

    console.log("\n✅ Seed completed successfully!\n");
    console.log("── Login credentials (password for all: password123) ──");
    console.log("  Admin:   admin@taskflow.com");
    console.log("  Member:  rahul@taskflow.com");
    console.log("  Member:  ananya@taskflow.com");
    console.log("  Member:  vikram@taskflow.com");
    console.log("  Member:  priya@taskflow.com");
    console.log("\n── Data created ──");
    console.log(`  Users:    ${users.length}`);
    console.log(`  Projects: 4 (ECOM, CHAT, MOBL, HRDB)`);
    console.log(
      `  Tasks:    ${ecommerceTasks.length + chatbotTasks.length + mobileTasks.length + hrTasks.length}`
    );
    console.log(`  Activities: ${datedActivities.length}`);
    console.log("\nOpen http://localhost:5174 and sign in as admin@taskflow.com\n");

    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exit(1);
  }
};

seed();
