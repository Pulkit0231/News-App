require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const News = require("./models/News");

// ── All 30 articles from newsdata.json ────────────────────────
const newsData = [
  {
    title: "Government Launches New Digital Services Portal",
    description: "Citizens can now access multiple public services through a unified digital platform designed to improve accessibility and efficiency.",
    imageUrl: "https://picsum.photos/800/450?random=1",
    category: "Government",
  },
  {
    title: "Tech Startup Raises Major Investment Round",
    description: "The company plans to use the new funding to expand its operations, hire talent, and accelerate product development.",
    imageUrl: "https://picsum.photos/800/450?random=2",
    category: "Technology",
  },
  {
    title: "Scientists Discover Promising Renewable Energy Solution",
    description: "Researchers have unveiled a new approach that could significantly improve energy storage and sustainability efforts.",
    imageUrl: "https://picsum.photos/800/450?random=3",
    category: "Environment",
  },
  {
    title: "National Sports Team Secures Historic Victory",
    description: "Fans celebrated across the country after the team delivered an impressive performance in the championship match.",
    imageUrl: "https://picsum.photos/800/450?random=4",
    category: "Sports",
  },
  {
    title: "New Infrastructure Project Approved for Development",
    description: "Officials announced plans for a major project aimed at improving transportation and economic growth.",
    imageUrl: "https://picsum.photos/800/450?random=5",
    category: "Government",
  },
  {
    title: "Healthcare Initiative Expands Access to Rural Areas",
    description: "The program will provide medical services and resources to underserved communities nationwide.",
    imageUrl: "https://picsum.photos/800/450?random=6",
    category: "Health",
  },
  {
    title: "Education Reforms Introduced in Public Schools",
    description: "The reforms focus on digital learning, practical skills, and improved curriculum standards.",
    imageUrl: "https://picsum.photos/800/450?random=7",
    category: "Education",
  },
  {
    title: "Major Retail Brand Announces Expansion Plans",
    description: "The company is expected to open new locations and create hundreds of employment opportunities.",
    imageUrl: "https://picsum.photos/800/450?random=8",
    category: "Finance",
  },
  {
    title: "Researchers Make Breakthrough in Medical Science",
    description: "A new treatment approach has shown encouraging results in early-stage clinical studies.",
    imageUrl: "https://picsum.photos/800/450?random=9",
    category: "Health",
  },
  {
    title: "Tourism Industry Reports Strong Growth",
    description: "Travel destinations recorded increased visitor numbers as demand continues to recover.",
    imageUrl: "https://picsum.photos/800/450?random=10",
    category: "Finance",
  },
  {
    title: "City Introduces Smart Traffic Management System",
    description: "The initiative aims to reduce congestion and improve commuting experiences for residents.",
    imageUrl: "https://picsum.photos/800/450?random=11",
    category: "Technology",
  },
  {
    title: "Local Businesses Benefit from New Economic Policies",
    description: "Industry leaders welcomed the measures designed to support growth and innovation.",
    imageUrl: "https://picsum.photos/800/450?random=12",
    category: "Finance",
  },
  {
    title: "Space Agency Completes Successful Satellite Launch",
    description: "The mission is expected to enhance communication and environmental monitoring capabilities.",
    imageUrl: "https://picsum.photos/800/450?random=13",
    category: "Technology",
  },
  {
    title: "Environmental Campaign Gains Public Support",
    description: "Communities are participating in initiatives focused on sustainability and conservation.",
    imageUrl: "https://picsum.photos/800/450?random=14",
    category: "Environment",
  },
  {
    title: "Financial Markets Show Positive Momentum",
    description: "Analysts attribute the gains to improved economic indicators and investor confidence.",
    imageUrl: "https://picsum.photos/800/450?random=15",
    category: "Finance",
  },
  {
    title: "New Mobile Technology Unveiled at Industry Event",
    description: "The latest innovation promises faster performance and enhanced user experiences.",
    imageUrl: "https://picsum.photos/800/450?random=16",
    category: "Technology",
  },
  {
    title: "Agricultural Sector Adopts Advanced Farming Methods",
    description: "Farmers are leveraging technology to improve productivity and resource management.",
    imageUrl: "https://picsum.photos/800/450?random=17",
    category: "General",
  },
  {
    title: "Major Airline Announces Additional Routes",
    description: "The expansion is expected to improve connectivity and increase travel options.",
    imageUrl: "https://picsum.photos/800/450?random=18",
    category: "General",
  },
  {
    title: "Community Development Program Receives Funding",
    description: "The initiative will support local projects focused on education, health, and infrastructure.",
    imageUrl: "https://picsum.photos/800/450?random=19",
    category: "Government",
  },
  {
    title: "New Research Highlights Climate Trends",
    description: "Scientists emphasized the importance of continued monitoring and adaptation strategies.",
    imageUrl: "https://picsum.photos/800/450?random=20",
    category: "Environment",
  },
  {
    title: "Technology Conference Attracts Global Participants",
    description: "Experts gathered to discuss emerging innovations and future industry opportunities.",
    imageUrl: "https://picsum.photos/800/450?random=21",
    category: "Technology",
  },
  {
    title: "Public Transport Modernization Project Begins",
    description: "Authorities aim to improve efficiency, reliability, and passenger experience.",
    imageUrl: "https://picsum.photos/800/450?random=22",
    category: "Government",
  },
  {
    title: "Manufacturing Sector Reports Increased Production",
    description: "Companies cited strong demand and improved supply chain conditions.",
    imageUrl: "https://picsum.photos/800/450?random=23",
    category: "Finance",
  },
  {
    title: "Cultural Festival Draws Large Crowds",
    description: "Visitors enjoyed performances, exhibitions, and activities celebrating local heritage.",
    imageUrl: "https://picsum.photos/800/450?random=24",
    category: "General",
  },
  {
    title: "Digital Payment Adoption Continues to Rise",
    description: "Consumers are increasingly choosing convenient and secure online payment options.",
    imageUrl: "https://picsum.photos/800/450?random=25",
    category: "Technology",
  },
  {
    title: "Renewable Energy Investments Reach New High",
    description: "Industry reports indicate strong interest in sustainable energy projects worldwide.",
    imageUrl: "https://picsum.photos/800/450?random=26",
    category: "Environment",
  },
  {
    title: "Construction Industry Sees Growth in New Projects",
    description: "Developers announced several initiatives focused on residential and commercial spaces.",
    imageUrl: "https://picsum.photos/800/450?random=27",
    category: "Finance",
  },
  {
    title: "University Launches Innovation Research Center",
    description: "The facility will support collaboration between researchers, students, and industry experts.",
    imageUrl: "https://picsum.photos/800/450?random=28",
    category: "Education",
  },
  {
    title: "E-Commerce Sales Reach Record Levels",
    description: "Online retailers reported strong growth driven by changing consumer preferences.",
    imageUrl: "https://picsum.photos/800/450?random=29",
    category: "Finance",
  },
  {
    title: "International Trade Agreements Strengthen Partnerships",
    description: "Officials highlighted opportunities for economic cooperation and market expansion.",
    imageUrl: "https://picsum.photos/800/450?random=30",
    category: "Government",
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await News.deleteMany({});
    console.log("🗑️  Cleared existing news data");

    // Insert all 30 articles
    const inserted = await News.insertMany(newsData);
    console.log(`✅ Seeded ${inserted.length} news articles successfully`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Seed error:", error.message);
    process.exit(1);
  }
};

seedDatabase();
