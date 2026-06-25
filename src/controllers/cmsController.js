// ✅ GET HOME CONTENT
export const getHomeContent = async (req, res) => {
  try {
    res.json({
      page_name: "home",
      hero: {
        title: "Professional Home Services",
        subtitle: "Cleaning, Laundry, Moving & Repair",
      },
      services: [
        { id: 1, name: "Cleaning", icon: "cleaning" },
        { id: 2, name: "Laundry", icon: "laundry" },
        { id: 3, name: "Moving", icon: "moving" },
        { id: 4, name: "Repair", icon: "repair" },
      ],
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ GET FAQS
export const getFaqs = async (req, res) => {
  try {
    res.json({
      faqs: [
        {
          id: 1,
          question: "How do I book a service?",
          answer: "You can book a service through our app or website.",
        },
        {
          id: 2,
          question: "What payment methods do you accept?",
          answer: "We accept credit cards, debit cards, and mobile banking.",
        },
        {
          id: 3,
          question: "Can I cancel my booking?",
          answer: "Yes, you can cancel up to 24 hours before the scheduled time.",
        },
      ],
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ GET ABOUT
export const getAbout = async (req, res) => {
  try {
    res.json({
      title: "About Cmetayer",
      description: "We provide professional home services across the country.",
      founded: "2020",
      team_size: "500+",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ CONTACT US
export const contactUs = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    console.log(`Contact from ${name} (${email}): ${message}`);

    res.json({ message: "Message received. We will get back to you soon." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};