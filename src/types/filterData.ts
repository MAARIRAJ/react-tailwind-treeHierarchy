export type FilterItem = {
  id: string;
  name: string;
  count?: number;
  children?: FilterItem[];
};

export const filterData: FilterItem[] = [
{
  id: "1",
  name: "Football League",
  count: 525,
  children: [
    {
      id: "1-1",
      name: "Team Stats",
      count: 45,
      children: [
        {
          id: "1-1-1",
          name: "Goals & Assists",
          count: 20,
          children: [
            { id: "1-1-1-1", name: "Top Scorers", count: 10 },
            { id: "1-1-1-2", name: "Most Assists", count: 10 },
          ],
        },
        { id: "1-1-2", name: "Fouls & Cards", count: 60 },
        { id: "1-1-3", name: "Possession & Passes", count: 20 },
        { id: "1-1-4", name: "Shots & Saves", count: 5 },
      ],
    },
    {
      id: "1-2",
      name: "Player Profiles",
      count: 20,
      children: [
        { id: "1-2-1", name: "Strikers", count: 15 },
        { id: "1-2-2", name: "Defenders", count: 5 },
      ],
    },
  ],
}
,
  {
    id: "2",
    name: "Cricket Series",
    count: 60,
    children: [
      {
        id: "2-1",
        name: "Match Stats",
        count: 30,
        children: [
          { id: "2-1-1", name: "Runs & Wickets", count: 15 },
          { id: "2-1-2", name: "Overs & Economy", count: 15 },
        ],
      },
    ],
  },

  {
    id: "3",
    name: "Temporal Data",
    count: 60,
    children: [
      {
        id: "3-1",
        name: "Date & Time",
        count: 30,
        children: [
          { id: "3-1-1", name: "Calendar Data", count: 15 },
          { id: "3-1-2", name: "Time Series", count: 15 },
        ],
      },
    ],
  },
  {
    id: "4",
    name: "Meshwork Element",
    count: 525,
    children: [
      {
        id: "4-1",
        name: "Numeric & Quantitative Data",
        count: 45,
        children: [
          { id: "4-1-1", name: "Logical & Binary Data", count: 20 },
          { id: "4-1-2", name: "Temporal Data", count: 60 },
          { id: "4-1-3", name: "Relational & Container Data", count: 20 },
          { id: "4-1-4", name: "Qualitative Data", count: 5 },
        ],
      },
      {
        id: "4-2",
        name: "Relational & Container Data",
        count: 20,
        children: [
          { id: "4-2-1", name: "Array Data", count: 15 },
          { id: "4-2-2", name: "Matrix Data", count: 5 },
        ],
      },
    ],
  },
  {
    id: "5",
    name: "Network Structures",
    count: 300,
    children: [
      {
        id: "5-1",
        name: "Graphs",
        count: 120,
        children: [
          { id: "5-1-1", name: "Directed Graphs", count: 60 },
          { id: "5-1-2", name: "Undirected Graphs", count: 60 },
        ],
      },
    ],
  },
  {
    id: "6",
    name: "Hierarchical Data",
    count: 200,
    children: [
      {
        id: "6-1",
        name: "Trees",
        count: 150,
        children: [
          { id: "6-1-1", name: "Binary Trees", count: 80 },
          { id: "6-1-2", name: "N-ary Trees", count: 70 },
        ],
      },
    ],
  },
  {
    id: "7",
    name: "Statistical Elements",
    count: 400,
    children: [
      {
        id: "7-1",
        name: "Descriptive Statistics",
        count: 150,
        children: [
          { id: "7-1-1", name: "Mean & Median", count: 70 },
          { id: "7-1-2", name: "Variance & Standard Deviation", count: 80 },
        ],
      },
      {
        id: "7-2",
        name: "Inferential Statistics",
        count: 100,
        children: [
          { id: "7-2-1", name: "Hypothesis Testing", count: 60 },
          { id: "7-2-2", name: "Regression Analysis", count: 40 },
        ],
      },
    ],
  },
  {
    id: "8",
    name: "Geospatial Data",
    count: 250,
    children: [
      {
        id: "8-1",
        name: "Vector Data",
        count: 120,
        children: [
          { id: "8-1-1", name: "Points & Lines", count: 60 },
          { id: "8-1-2", name: "Polygons", count: 60 },
        ],
      },
      {
        id: "8-2",
        name: "Raster Data",
        count: 130,
        children: [
          { id: "8-2-1", name: "Satellite Imagery", count: 80 },
          { id: "8-2-2", name: "Digital Elevation Models", count: 50 },
        ],
      },
    ],
  },
  {
    id: "9",
    name: "Simulation Data",
    count: 180,
    children: [
      {
        id: "9-1",
        name: "Agent-Based Models",
        count: 100,
        children: [
          { id: "9-1-1", name: "Single-Agent", count: 60 },
          { id: "9-1-2", name: "Multi-Agent", count: 40 },
        ],
      },
      {
        id: "9-2",
        name: "Monte Carlo Simulations",
        count: 80,
        children: [
          { id: "9-2-1", name: "Random Sampling", count: 50 },
          { id: "9-2-2", name: "Stochastic Processes", count: 30 },
        ],
      },
    ],
  },
];

