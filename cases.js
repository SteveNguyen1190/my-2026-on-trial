// Every number here comes from my own project log or a public count made on the date shown.
// "bars" are drawn to scale within one case; "figure" is one big number instead. "verdict" is what the evidence said, not what I hoped.
window.CASES = [
  {
    id: "01", date: "Dec 11", title: "Big vendors don't answer small developers",
    claim: "Ask a big data company for permission to resell its data and you'll never hear back.",
    verdict: false,
    evidence: "I asked on December 10. The written yes, with conditions, arrived on December 11.",
    bars: [], figure: "1 day", figureLabel: "from my question to a written yes",
    changed: "I tell them about each new tool before it goes public. That was one of the conditions."
  },
  {
    id: "02", date: "Dec 11", title: "Popular means profitable",
    claim: "Build for the niches with the most users and the money will follow.",
    verdict: false,
    evidence: "I ranked 100 niches by number of users and started planning. Then I worked out the money. The 89 I hadn't built came to an estimated $18 a month. Not each. Together.",
    bars: [], figure: "$18 a month", figureLabel: "my estimate for all 89 niches together",
    changed: "Lists get sorted by money first. Users come second."
  },
  {
    id: "03", date: "Dec 18", title: "Post it and they will come",
    claim: "Share your tool in the community channel and you'll get users.",
    verdict: false,
    evidence: "I looked up 41 tools other people had promoted in one busy channel, about five weeks after they were posted. 34 of them had one monthly user or none. The other 7 belonged to the same two sellers.",
    bars: [{ label: "0 or 1 monthly user", value: 34, text: "34 tools" }, { label: "48 or more", value: 7, text: "7 tools" }],
    changed: "I crossed channel promo off my list."
  },
  {
    id: "04", date: "Dec 19", title: "The dashboard says profit",
    claim: "My dashboard shows a profit, so I'm making money.",
    verdict: false,
    evidence: "The dashboard said I'd made $5.61. The balance of the data service behind my tool had dropped by $28.46 in nine days, mostly spent by people on free plans.",
    bars: [{ label: "Earned, says the dashboard", value: 5.61, text: "$5.61" }, { label: "Gone, says the balance", value: 28.46, text: "$28.46" }],
    changed: "Free plans can't spend my balance anymore. I check the balance, not the dashboard."
  },
  {
    id: "05", date: "Dec 24", title: "Published means findable",
    claim: "Once your tool is live in the store, people can find it.",
    verdict: false,
    evidence: "I ran 15 searches that should have led to five of my tools and pulled the first 100 results of each. My tools showed up in none of them.",
    bars: [{ label: "Results I checked", value: 1500, text: "1,500" }, { label: "Results that were mine", value: 0, text: "0" }],
    changed: "I renamed another tool that was missing from the top 100. The next day it ranked 42nd for one search. Progress, technically."
  },
  {
    id: "06", date: "Dec 24", title: "More tools, more users",
    claim: "In an online tool store, sellers with more tools have more users.",
    verdict: true,
    evidence: "I counted 8,522 sellers who charge for their tools. The median seller with one tool had 1 user a month. The median seller with more than 100 tools had 265. That doesn't prove the tools bring the users: big sellers may simply have been around longer.",
    bars: [{ label: "1 tool", value: 1, text: "1 user" }, { label: "2 to 4 tools", value: 2, text: "2 users" }, { label: "5 to 10 tools (me)", value: 4, text: "4 users" }, { label: "11 to 30 tools", value: 15, text: "15 users" }, { label: "31 to 100 tools", value: 54, text: "54 users" }, { label: "Over 100 tools", value: 265, text: "265 users" }],
    changed: "I have six tools, so I stopped counting on the store alone."
  },
  {
    id: "07", date: "Dec 30", title: "Contests are a long shot",
    claim: "Most entries in online developer contests win nothing.",
    verdict: true,
    evidence: "I counted seven sets of past contests: 3,799 entries, 127 prizes. That's about 3 in 100.",
    bars: [{ label: "Entries", value: 3799, text: "3,799" }, { label: "Prizes", value: 127, text: "127" }],
    changed: "I entered one the next day. Then I made this page and entered again."
  },
  {
    id: "08", date: "Dec 31", title: "January excitement lasts",
    claim: "New Year's excitement holds up until Quitter's Day, the second Friday of January.",
    verdict: false,
    evidence: "Over 11 Januaries, views of Wikipedia's \"New Year's resolution\" page dropped below half of their peak after a median of 3 days. By the second Friday they were at 12%.",
    bars: [{ label: "Peak day", value: 100, text: "100%" }, { label: "Second Friday", value: 12, text: "12%" }],
    changed: "My 2027 goals have check dates, not enthusiasm."
  },
  {
    id: "09", date: "Dec 31", title: "I picked the smart category",
    claim: "I entered the contest category with the better odds.",
    verdict: false,
    evidence: "I counted after I'd already published. My category had about 107 entries for 3 prizes. The other one had about 67 entries for 7. You're looking at my entry for the other one.",
    bars: [{ label: "Entries per prize, my pick", value: 36, text: "about 36" }, { label: "Entries per prize, the other one", value: 10, text: "about 10" }],
    changed: "Count first. Then click Publish."
  }
];

window.OPEN_CASES = [
  { id: "10", due: "Jan 8, 2027", claim: "My side projects can pay for the tools I build them with." },
  { id: "11", due: "Jan 28, 2027", claim: "This page will win something." }
];

// Commits per day in my main project, from its git log. The log starts on December 7.
window.COMMITS = { 7: 10, 8: 7, 9: 13, 10: 53, 11: 21, 12: 18, 13: 3, 16: 1, 18: 7, 19: 11, 21: 10, 23: 9, 24: 8, 25: 3, 26: 1, 27: 1, 28: 2, 29: 2 };
