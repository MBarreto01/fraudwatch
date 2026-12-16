type ReviewStatus = "Not Required" | "Pending" | "Resolved";

export interface Transaction {
    id: string;
    amount: number;
    riskScore: number;
    reviewStatus: ReviewStatus;
}

