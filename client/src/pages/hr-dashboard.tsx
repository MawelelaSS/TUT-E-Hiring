import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, FileText, Calendar, Briefcase, TrendingUp, Clock } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function HRDashboard() {
  // TODO: Remove mock data
  const stats = [
    { label: "Total Applications", value: 247, icon: FileText, color: "text-primary", trend: "+12%" },
    { label: "Pending Review", value: 89, icon: Clock, color: "text-chart-3", trend: "+5%" },
    { label: "Shortlisted", value: 45, icon: Users, color: "text-chart-1", trend: "+8%" },
    { label: "Positions Open", value: 12, icon: Briefcase, color: "text-chart-2", trend: "-2" },
  ];

  const recentApplications = [
    {
      id: "1",
      name: "Sarah Johnson",
      position: "Mathematics Tutor",
      department: "Faculty of Science",
      status: "submitted" as const,
      appliedDate: "2025-11-12",
      aiScore: 92
    },
    {
      id: "2",
      name: "Michael Chen",
      position: "Computer Science Assistant",
      department: "Faculty of ICT",
      status: "under_review" as const,
      appliedDate: "2025-11-12",
      aiScore: 88
    },
    {
      id: "3",
      name: "Emma Williams",
      position: "Physics Lab Assistant",
      department: "Faculty of Science",
      status: "shortlisted" as const,
      appliedDate: "2025-11-11",
      aiScore: 95
    },
    {
      id: "4",
      name: "David Brown",
      position: "English Writing Tutor",
      department: "Faculty of Humanities",
      status: "interview_scheduled" as const,
      appliedDate: "2025-11-10",
      aiScore: 87
    },
  ];

  const upcomingInterviews = [
    { candidate: "Emma Williams", position: "Physics Lab Assistant", date: "2025-11-20", time: "10:00 AM" },
    { candidate: "David Brown", position: "English Writing Tutor", date: "2025-11-20", time: "14:00 PM" },
    { candidate: "Lisa Anderson", position: "Chemistry Tutor", date: "2025-11-21", time: "11:00 AM" },
  ];

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2" data-testid="text-dashboard-title">HR Dashboard</h1>
          <p className="text-muted-foreground">Overview of recruitment activities and metrics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" data-testid="button-export-report">
            <TrendingUp className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button data-testid="button-post-job">
            <Briefcase className="w-4 h-4 mr-2" />
            Post New Job
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} data-testid={`card-stat-${idx}`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <div className="text-2xl font-bold" data-testid={`text-stat-value-${idx}`}>{stat.value}</div>
                <span className={`text-xs ${stat.trend.startsWith('+') ? 'text-chart-1' : 'text-muted-foreground'}`}>
                  {stat.trend}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Applications</CardTitle>
                <Button variant="ghost" size="sm" data-testid="button-view-all-applications">View All</Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium">Candidate</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Position</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">AI Score</th>
                      <th className="px-4 py-3 text-right text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentApplications.map((app) => (
                      <tr key={app.id} className="border-b last:border-0 hover-elevate" data-testid={`row-application-${app.id}`}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="text-xs">{getInitials(app.name)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium text-sm">{app.name}</div>
                              <div className="text-xs text-muted-foreground">{app.department}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm">{app.position}</td>
                        <td className="px-4 py-3">
                          <StatusBadge status={app.status} />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{app.aiScore}%</span>
                            <div className="w-12 h-2 bg-muted rounded-full overflow-hidden">
                              <div className="h-full bg-primary" style={{ width: `${app.aiScore}%` }} />
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button variant="ghost" size="sm" data-testid={`button-review-${app.id}`}>Review</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Interviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingInterviews.map((interview, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-md border hover-elevate" data-testid={`interview-${idx}`}>
                  <Calendar className="w-5 h-5 text-primary mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{interview.candidate}</p>
                    <p className="text-xs text-muted-foreground truncate">{interview.position}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(interview.date).toLocaleDateString()} • {interview.time}
                    </p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full" size="sm" data-testid="button-view-calendar">
                View Full Calendar
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
