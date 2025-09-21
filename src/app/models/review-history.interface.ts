export interface ReviewStatusChange {
  status: 'pending' | 'approved' | 'rejected';
  timestamp: Date;
  updatedBy: string;
}

export interface ReviewTimestamps {
  createdAt: Date;
  updatedAt: Date;
  statusHistory: ReviewStatusChange[];
}
