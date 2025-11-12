import StatusBadge from '../StatusBadge';

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusBadge status="submitted" />
      <StatusBadge status="under_review" />
      <StatusBadge status="shortlisted" />
      <StatusBadge status="interview_scheduled" />
      <StatusBadge status="hired" />
      <StatusBadge status="rejected" />
    </div>
  );
}
