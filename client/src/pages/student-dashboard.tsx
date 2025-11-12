import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, FileText, Calendar, TrendingUp } from "lucide-react";
import JobCard from "@/components/JobCard";
import StatusBadge from "@/components/StatusBadge";
import { Badge } from "@/components/ui/badge";

export default function StudentDashboard() {
  // TODO: Remove mock data
  const stats = [
    { label: "Applications Submitted", value: 5, icon: FileText, color: "text-primary" },
    { label: "Interviews Scheduled", value: 2, icon: Calendar, color: "text-chart-2" },
    { label: "Offers Received", value: 1, icon: TrendingUp, color: "text-chart-1" },
  ];

  const recentJobs = [
    {
      id: "1",
      title: "Mathematics Tutor",
      department: "Faculty of Science",
      positionType: "Tutor",
      requirements: ["Average of 70% or higher", "Completed second year", "Strong communication skills"],
      deadline: "2025-12-31",
      postedDate: "2025-11-01"
    },
    {
      id: "2",
      title: "Computer Science Assistant",
      department: "Faculty of ICT",
      positionType: "Student Assistant",
      requirements: ["Programming skills in Java/Python", "GPA 3.0+", "Available 10 hours/week"],
      deadline: "2025-12-25",
      postedDate: "2025-11-05"
    }
  ];

  const myApplications = [
    { id: "1", position: "Physics Lab Assistant", department: "Faculty of Science", status: "shortlisted" as const, appliedDate: "2025-11-10" },
    { id: "2", position: "English Tutor", department: "Faculty of Humanities", status: "under_review" as const, appliedDate: "2025-11-08" },
    { id: "3", position: "Chemistry Tutor", department: "Faculty of Science", status: "interview_scheduled" as const, appliedDate: "2025-11-05" },
  ];

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2" data-testid="text-dashboard-title">Welcome Back!</h1>
        <p className="text-muted-foreground">Track your applications and find new opportunities</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} data-testid={`card-stat-${idx}`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid={`text-stat-value-${idx}`}>{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Available Positions</h2>
          <Button variant="outline" data-testid="button-view-all-jobs">View All</Button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {recentJobs.map((job) => (
            <JobCard
              key={job.id}
              {...job}
              onApply={(id) => console.log('Apply to job:', id)}
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">My Applications</h2>
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b bg-muted/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">Position</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Department</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Applied Date</th>
                    <th className="px-4 py-3 text-right text-sm font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {myApplications.map((app) => (
                    <tr key={app.id} className="border-b last:border-0 hover-elevate" data-testid={`row-application-${app.id}`}>
                      <td className="px-4 py-3 text-sm font-medium">{app.position}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{app.department}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {new Date(app.appliedDate).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button variant="ghost" size="sm" data-testid={`button-view-${app.id}`}>View</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
