const supportData = [
  {
    id: 1,
    ticketId: "UH-1001",
    customerName: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phoneNumber: "+91 9876543210",
    issue: "Unable to schedule a property visit.",
    category: "Booking",
    priority: "High",
    status: "Open",
    assignedTo: "Priya Singh",
    createdDate: "12 Jul 2026",
    chat: [
      {
        sender: "customer",
        message: "Hi, I'm unable to schedule a visit for Flat #203.",
        time: "10:15 AM",
      },
      {
        sender: "support",
        message: "I'll check this for you.",
        time: "10:18 AM",
      },
      {
        sender: "support",
        message: "The owner hasn't updated availability yet.",
        time: "10:20 AM",
      },
    ],
  },

  {
    id: 2,
    ticketId: "UH-1002",
    customerName: "Sneha Patil",
    email: "sneha.patil@gmail.com",
    phoneNumber: "+91 9823456781",
    issue: "Owner is not responding.",
    category: "Communication",
    priority: "Medium",
    status: "In Progress",
    assignedTo: "Amit Shah",
    createdDate: "13 Jul 2026",
    chat: [
      {
        sender: "customer",
        message: "I contacted the owner but didn't get any reply.",
        time: "11:30 AM",
      },
      {
        sender: "support",
        message: "We're trying to reach the owner.",
        time: "11:45 AM",
      },
    ],
  },

  {
    id: 3,
    ticketId: "UH-1003",
    customerName: "Rohan Mehta",
    email: "rohan.mehta@gmail.com",
    phoneNumber: "+91 9765432109",
    issue: "Deposit amount shown incorrectly.",
    category: "Payment",
    priority: "Critical",
    status: "Open",
    assignedTo: "Neha Verma",
    createdDate: "13 Jul 2026",
    chat: [
      {
        sender: "customer",
        message:
          "The deposit shown is different from what was discussed.",
        time: "9:00 AM",
      },
      {
        sender: "support",
        message:
          "We'll verify the listing information.",
        time: "9:10 AM",
      },
    ],
  },

  {
    id: 4,
    ticketId: "UH-1004",
    customerName: "Aisha Khan",
    email: "aisha.khan@gmail.com",
    phoneNumber: "+91 9988776655",
    issue: "Property photos are missing.",
    category: "Listing",
    priority: "Low",
    status: "Resolved",
    assignedTo: "Priya Singh",
    createdDate: "14 Jul 2026",
    chat: [
      {
        sender: "customer",
        message: "The property has no images.",
        time: "8:30 AM",
      },
      {
        sender: "support",
        message: "The owner has uploaded new photos.",
        time: "9:20 AM",
      },
      {
        sender: "customer",
        message: "Thanks! I can see them now.",
        time: "9:35 AM",
      },
    ],
  },

  {
    id: 5,
    ticketId: "UH-1005",
    customerName: "Vikas Yadav",
    email: "vikas.yadav@gmail.com",
    phoneNumber: "+91 9900112233",
    issue: "Unable to login.",
    category: "Account",
    priority: "High",
    status: "Resolved",
    assignedTo: "Amit Shah",
    createdDate: "15 Jul 2026",
    chat: [
      {
        sender: "customer",
        message:
          "I'm unable to login after resetting my password.",
        time: "2:15 PM",
      },
      {
        sender: "support",
        message:
          "Please clear your browser cache and try again.",
        time: "2:20 PM",
      },
      {
        sender: "customer",
        message: "It worked. Thank you!",
        time: "2:28 PM",
      },
    ],
  },

  {
    id: 6,
    ticketId: "UH-1006",
    customerName: "Karan Joshi",
    email: "karan.joshi@gmail.com",
    phoneNumber: "+91 9123456789",
    issue: "Map location is incorrect.",
    category: "Location",
    priority: "Medium",
    status: "In Progress",
    assignedTo: "Neha Verma",
    createdDate: "16 Jul 2026",
    chat: [
      {
        sender: "customer",
        message:
          "The location on the map is wrong.",
        time: "1:10 PM",
      },
      {
        sender: "support",
        message:
          "We'll update the coordinates shortly.",
        time: "1:18 PM",
      },
    ],
  },

  {
    id: 7,
    ticketId: "UH-1007",
    customerName: "Pooja Kulkarni",
    email: "pooja.kulkarni@gmail.com",
    phoneNumber: "+91 9871203456",
    issue: "Need to reschedule property visit.",
    category: "Booking",
    priority: "Low",
    status: "Open",
    assignedTo: "Priya Singh",
    createdDate: "17 Jul 2026",
    chat: [
      {
        sender: "customer",
        message:
          "Can I reschedule tomorrow's visit?",
        time: "5:20 PM",
      },
    ],
  },

  {
    id: 8,
    ticketId: "UH-1008",
    customerName: "Ankit Jain",
    email: "ankit.jain@gmail.com",
    phoneNumber: "+91 9898989898",
    issue: "Property marked unavailable.",
    category: "Listing",
    priority: "High",
    status: "Resolved",
    assignedTo: "Amit Shah",
    createdDate: "18 Jul 2026",
    chat: [
      {
        sender: "customer",
        message:
          "The property became unavailable suddenly.",
        time: "9:45 AM",
      },
      {
        sender: "support",
        message:
          "The owner confirmed it has been rented.",
        time: "10:00 AM",
      },
    ],
  },

  {
    id: 9,
    ticketId: "UH-1009",
    customerName: "Nisha Desai",
    email: "nisha.desai@gmail.com",
    phoneNumber: "+91 9876541230",
    issue: "Can't upload ID proof.",
    category: "Verification",
    priority: "Medium",
    status: "Open",
    assignedTo: "Neha Verma",
    createdDate: "19 Jul 2026",
    chat: [
      {
        sender: "customer",
        message:
          "Uploading my ID keeps failing.",
        time: "3:15 PM",
      },
    ],
  },

  {
    id: 10,
    ticketId: "UH-1010",
    customerName: "Aditya Rao",
    email: "aditya.rao@gmail.com",
    phoneNumber: "+91 9000011122",
    issue: "Need rent receipt.",
    category: "Payment",
    priority: "Low",
    status: "Resolved",
    assignedTo: "Priya Singh",
    createdDate: "20 Jul 2026",
    chat: [
      {
        sender: "customer",
        message:
          "Can I get last month's rent receipt?",
        time: "11:10 AM",
      },
      {
        sender: "support",
        message:
          "Sure! We've emailed it to you.",
        time: "11:20 AM",
      },
    ],
  },
  {
  id: 11,
  ticketId: "UH-1011",
  customerName: "Meera Kapoor",
  email: "meera.kapoor@gmail.com",
  phoneNumber: "+91 9876012345",
  issue: "Unable to upload profile picture.",
  category: "Account",
  priority: "Low",
  status: "Open",
  assignedTo: "Rohit Patil",
  createdDate: "21 Jul 2026",
  chat: [
    {
      sender: "customer",
      message: "My profile picture isn't uploading.",
      time: "10:15 AM",
    },
    {
      sender: "support",
      message: "Please try using a JPG or PNG image below 5MB.",
      time: "10:20 AM",
    },
  ],
},

{
  id: 12,
  ticketId: "UH-1012",
  customerName: "Siddharth More",
  email: "sid.more@gmail.com",
  phoneNumber: "+91 9823412345",
  issue: "Property marked as sold even though it's available.",
  category: "Listing",
  priority: "High",
  status: "In Progress",
  assignedTo: "Priya Singh",
  createdDate: "21 Jul 2026",
  chat: [
    {
      sender: "customer",
      message: "My listing is showing unavailable.",
      time: "9:30 AM",
    },
    {
      sender: "support",
      message: "We're checking this with our listings team.",
      time: "9:45 AM",
    },
  ],
},

{
  id: 13,
  ticketId: "UH-1013",
  customerName: "Akash Gupta",
  email: "akash.gupta@gmail.com",
  phoneNumber: "+91 9870001122",
  issue: "Incorrect rent displayed.",
  category: "Payment",
  priority: "Critical",
  status: "Open",
  assignedTo: "Neha Verma",
  createdDate: "22 Jul 2026",
  chat: [
    {
      sender: "customer",
      message: "Rent is showing ₹25,000 instead of ₹20,000.",
      time: "11:05 AM",
    },
  ],
},

{
  id: 14,
  ticketId: "UH-1014",
  customerName: "Ritika Jain",
  email: "ritika.jain@gmail.com",
  phoneNumber: "+91 9012345678",
  issue: "Unable to verify phone number.",
  category: "Verification",
  priority: "Medium",
  status: "Resolved",
  assignedTo: "Amit Shah",
  createdDate: "22 Jul 2026",
  chat: [
    {
      sender: "customer",
      message: "OTP is not arriving.",
      time: "2:20 PM",
    },
    {
      sender: "support",
      message: "The issue has been fixed. Please try again.",
      time: "2:35 PM",
    },
  ],
},

{
  id: 15,
  ticketId: "UH-1015",
  customerName: "Harsh Patel",
  email: "harsh.patel@gmail.com",
  phoneNumber: "+91 9123454321",
  issue: "Need invoice for security deposit.",
  category: "Payment",
  priority: "Low",
  status: "Resolved",
  assignedTo: "Priya Singh",
  createdDate: "23 Jul 2026",
  chat: [
    {
      sender: "customer",
      message: "Can I get the deposit invoice?",
      time: "12:40 PM",
    },
    {
      sender: "support",
      message: "We've emailed the invoice to you.",
      time: "12:55 PM",
    },
  ],
},

{
  id: 16,
  ticketId: "UH-1016",
  customerName: "Anjali Deshmukh",
  email: "anjali.d@gmail.com",
  phoneNumber: "+91 9988771122",
  issue: "Owner cancelled scheduled visit.",
  category: "Booking",
  priority: "High",
  status: "Open",
  assignedTo: "Rohit Patil",
  createdDate: "24 Jul 2026",
  chat: [
    {
      sender: "customer",
      message: "The visit got cancelled without notice.",
      time: "4:10 PM",
    },
  ],
},

{
  id: 17,
  ticketId: "UH-1017",
  customerName: "Nikhil Kulkarni",
  email: "nikhil.k@gmail.com",
  phoneNumber: "+91 9876549876",
  issue: "Payment failed but amount deducted.",
  category: "Payment",
  priority: "Critical",
  status: "In Progress",
  assignedTo: "Neha Verma",
  createdDate: "24 Jul 2026",
  chat: [
    {
      sender: "customer",
      message: "Money got deducted but booking failed.",
      time: "8:30 AM",
    },
    {
      sender: "support",
      message: "Finance team is investigating the transaction.",
      time: "8:50 AM",
    },
  ],
},

{
  id: 18,
  ticketId: "UH-1018",
  customerName: "Deepali Pawar",
  email: "deepali.p@gmail.com",
  phoneNumber: "+91 9765123489",
  issue: "Cannot edit property details.",
  category: "Listing",
  priority: "Medium",
  status: "Open",
  assignedTo: "Amit Shah",
  createdDate: "25 Jul 2026",
  chat: [
    {
      sender: "customer",
      message: "The edit button isn't working.",
      time: "5:00 PM",
    },
  ],
},

{
  id: 19,
  ticketId: "UH-1019",
  customerName: "Yash Thakur",
  email: "yash.t@gmail.com",
  phoneNumber: "+91 9000099999",
  issue: "Tenant profile not loading.",
  category: "Account",
  priority: "Medium",
  status: "Resolved",
  assignedTo: "Priya Singh",
  createdDate: "25 Jul 2026",
  chat: [
    {
      sender: "customer",
      message: "The tenant profile page stays blank.",
      time: "9:15 AM",
    },
    {
      sender: "support",
      message: "The issue has been fixed. Please refresh the page.",
      time: "9:35 AM",
    },
  ],
},

{
  id: 20,
  ticketId: "UH-1020",
  customerName: "Komal Shinde",
  email: "komal.shinde@gmail.com",
  phoneNumber: "+91 9812345678",
  issue: "Need help changing registered email.",
  category: "Account",
  priority: "Low",
  status: "In Progress",
  assignedTo: "Rohit Patil",
  createdDate: "26 Jul 2026",
  chat: [
    {
      sender: "customer",
      message: "How can I update my registered email?",
      time: "3:00 PM",
    },
    {
      sender: "support",
      message: "Please verify your identity first.",
      time: "3:12 PM",
    },
  ],
},
{
  id: 21,
  ticketId: "UH-1021",
  customerName: "Harsh Patel",
  email: "harsh.patel@gmail.com",
  phoneNumber: "+91 9898012345",
  issue: "Unable to save shortlisted properties.",
  category: "Wishlist",
  priority: "Medium",
  status: "Open",
  assignedTo: "Priya Singh",
  createdDate: "31 Jul 2026",
  chat: [
    {
      sender: "customer",
      message: "My shortlisted properties disappear after refresh.",
      time: "9:10 AM",
    },
    {
      sender: "support",
      message: "We'll investigate the issue.",
      time: "9:18 AM",
    },
  ],
},

{
  id: 22,
  ticketId: "UH-1022",
  customerName: "Neel Shah",
  email: "neel.shah@gmail.com",
  phoneNumber: "+91 9876012345",
  issue: "Unable to verify phone number.",
  category: "Verification",
  priority: "High",
  status: "In Progress",
  assignedTo: "Amit Shah",
  createdDate: "01 Aug 2026",
  chat: [
    {
      sender: "customer",
      message: "OTP never arrives.",
      time: "11:15 AM",
    },
    {
      sender: "support",
      message: "We're checking with the SMS provider.",
      time: "11:28 AM",
    },
  ],
},

{
  id: 23,
  ticketId: "UH-1023",
  customerName: "Ishita Joshi",
  email: "ishita.joshi@gmail.com",
  phoneNumber: "+91 9897123456",
  issue: "Incorrect rent amount displayed.",
  category: "Listing",
  priority: "Critical",
  status: "Open",
  assignedTo: "Neha Verma",
  createdDate: "02 Aug 2026",
  chat: [
    {
      sender: "customer",
      message: "The rent shown is ₹18,000 instead of ₹15,000.",
      time: "2:10 PM",
    },
  ],
},

{
  id: 24,
  ticketId: "UH-1024",
  customerName: "Megha Kulkarni",
  email: "megha.k@gmail.com",
  phoneNumber: "+91 9812312345",
  issue: "Need invoice for previous payment.",
  category: "Payment",
  priority: "Low",
  status: "Resolved",
  assignedTo: "Priya Singh",
  createdDate: "03 Aug 2026",
  chat: [
    {
      sender: "customer",
      message: "Can I download my invoice?",
      time: "4:20 PM",
    },
    {
      sender: "support",
      message: "We've emailed the invoice.",
      time: "4:35 PM",
    },
  ],
},

{
  id: 25,
  ticketId: "UH-1025",
  customerName: "Sagar Pawar",
  email: "sagar.pawar@gmail.com",
  phoneNumber: "+91 9876512345",
  issue: "Owner cancelled scheduled visit.",
  category: "Booking",
  priority: "High",
  status: "In Progress",
  assignedTo: "Amit Shah",
  createdDate: "04 Aug 2026",
  chat: [
    {
      sender: "customer",
      message: "My visit got cancelled without notice.",
      time: "8:40 AM",
    },
    {
      sender: "support",
      message: "We're contacting the owner.",
      time: "8:55 AM",
    },
  ],
},

{
  id: 26,
  ticketId: "UH-1026",
  customerName: "Ritika Singh",
  email: "ritika.singh@gmail.com",
  phoneNumber: "+91 9900012456",
  issue: "Profile picture not updating.",
  category: "Account",
  priority: "Medium",
  status: "Resolved",
  assignedTo: "Neha Verma",
  createdDate: "05 Aug 2026",
  chat: [
    {
      sender: "customer",
      message: "My new profile photo isn't visible.",
      time: "12:10 PM",
    },
    {
      sender: "support",
      message: "Please refresh the app. The issue has been fixed.",
      time: "12:25 PM",
    },
  ],
},

{
  id: 27,
  ticketId: "UH-1027",
  customerName: "Akash More",
  email: "akash.more@gmail.com",
  phoneNumber: "+91 9765412345",
  issue: "Property owner asking for extra deposit.",
  category: "Payment",
  priority: "Critical",
  status: "Open",
  assignedTo: "Priya Singh",
  createdDate: "06 Aug 2026",
  chat: [
    {
      sender: "customer",
      message: "Owner requested additional deposit not mentioned in listing.",
      time: "6:45 PM",
    },
  ],
},

{
  id: 28,
  ticketId: "UH-1028",
  customerName: "Divya Nair",
  email: "divya.nair@gmail.com",
  phoneNumber: "+91 9004512345",
  issue: "Unable to upload property images.",
  category: "Listing",
  priority: "Medium",
  status: "Resolved",
  assignedTo: "Amit Shah",
  createdDate: "07 Aug 2026",
  chat: [
    {
      sender: "customer",
      message: "Images fail to upload every time.",
      time: "10:35 AM",
    },
    {
      sender: "support",
      message: "Issue resolved after server update.",
      time: "11:00 AM",
    },
  ],
},

{
  id: 29,
  ticketId: "UH-1029",
  customerName: "Yash Deshmukh",
  email: "yash.d@gmail.com",
  phoneNumber: "+91 9321412345",
  issue: "Need to change registered email.",
  category: "Account",
  priority: "Low",
  status: "Resolved",
  assignedTo: "Neha Verma",
  createdDate: "08 Aug 2026",
  chat: [
    {
      sender: "customer",
      message: "I'd like to update my registered email address.",
      time: "3:00 PM",
    },
    {
      sender: "support",
      message: "Your email has been updated successfully.",
      time: "3:20 PM",
    },
  ],
},

{
  id: 30,
  ticketId: "UH-1030",
  customerName: "Tanvi Chavan",
  email: "tanvi.chavan@gmail.com",
  phoneNumber: "+91 9815512345",
  issue: "Unable to contact property owner.",
  category: "Communication",
  priority: "High",
  status: "In Progress",
  assignedTo: "Priya Singh",
  createdDate: "09 Aug 2026",
  chat: [
    {
      sender: "customer",
      message: "Calls and messages to the owner are not going through.",
      time: "5:10 PM",
    },
    {
      sender: "support",
      message: "We're verifying the owner's contact information.",
      time: "5:25 PM",
    },
  ],
},
];

export default supportData;