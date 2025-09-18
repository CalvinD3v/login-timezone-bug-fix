export const mockData = {
  timeframes: [
    {
      timeframe: "2025-08",
      indices: [
        {
          indexName: "ASIA",
          values: [
            { businessId: "B1", type: "GP20", count: 100.2333 },
            { businessId: "B1", type: "GP40", count: 90.23 },
            { businessId: "B2", type: "GP20", count: 80 },
            { businessId: "B2", type: "GP40", count: 50.2334883 },
          ],
        },
        {
          indexName: "EU",
          values: [
            { businessId: "B1", type: "GP20", count: null },
            { businessId: "B1", type: "GP40", count: null },
            { businessId: "B2", type: "GP20", count: null },
            { businessId: "B2", type: "GP40", count: null },
          ],
        },
      ],
    },
    {
      timeframe: "2025-09",
      indices: [
        {
          indexName: "ASIA",
          values: [
            { businessId: "B1", type: "GP20", count: 300.26783623 },
            { businessId: "B1", type: "GP40", count: null },
            { businessId: "B2", type: "GP20", count: null },
            { businessId: "B2", type: "GP40", count: null },
          ],
        },
        {
          indexName: "EU",
          values: [
            { businessId: "B1", type: "GP20", count: null },
            { businessId: "B1", type: "GP40", count: 300.23232 },
            { businessId: "B2", type: "GP20", count: null },
            { businessId: "B2", type: "GP40", count: null },
          ],
        },
      ],
    },
  ],
}
