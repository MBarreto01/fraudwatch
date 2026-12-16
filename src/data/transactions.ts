import type { Transaction } from "../types/Transaction";

export const transactions: Transaction[] = [
    {id: "AAA-01", amount: 100, riskScore: 79, reviewStatus: "Pending"},
    {id: "BBB-01", amount: 900, riskScore: 100, reviewStatus: "Resolved"},
    {id: "CCC-01", amount: 1, riskScore: 1, reviewStatus: "Not Required"},
    {id: "BBB-02", amount: 353, riskScore: 67, reviewStatus: "Resolved"},
    {id: "BBB-03", amount: 202, riskScore: 48, reviewStatus: "Not Required"}
];