import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import StatusBadge from "@/components/StatusBadge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Download, FileText, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ViewApplicants() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedPosition, setSelectedPosition] = useState("all");

  // TODO: Remove mock data
  const applicants = [
    {
      id: "1",
      name: "Sarah Johnson",
      studentNumber: "217123456",
      email: "217123456@tut4life.ac.za",
      position: "Mathematics Tutor",
      department: "Faculty of Science",
      status: "shortlisted" as const,
      appliedDate: "2025-11-10",
      aiScore: 95,
      gpa: 3.8,
      experience: "2 years tutoring experience",
      skills: ["Calculus", "Linear Algebra", "Statistics"]
    },
    {
      id: "2",
      name: "Michael Chen",
      studentNumber: "217234567",
      email: "217234567@tut4life.ac.za",
      position: "Computer Science Assistant",
      department: "Faculty of ICT",
      status: "under_review" as const,
      appliedDate: "2025-11-12",
      aiScore: 88,
      gpa: 3.6,
      experience: "Previous TA for Data Structures",
      skills: ["Java", "Python", "Algorithms"]
    },
    {
      id: "3",
      name: "Emma Williams",
      studentNumber: "217345678",
      email: "217345678@tut4life.ac.za",
      position: "Physics Lab Assistant",
      department: "Faculty of Science",
      status: "interview_scheduled" as const,
      appliedDate: "2025-11-08",
      aiScore: 92,
      gpa: 3.9,
      experience: "Lab safety certified",
      skills: ["Lab Safety", "Experimental Design", "Data Analysis"]
    },
    {
      id: "4",
      name: "David Brown",
      studentNumber: "217456789",
      email: "217456789@tut4life.ac.za",
      position: "English Writing Tutor",
      department: "Faculty of Humanities",
      status: "submitted" as const,
      appliedDate: "2025-11-13",
      aiScore: 82,
      gpa: 3.5,
      experience: "Writing center volunteer",
      skills: ["Academic Writing", "Grammar", "Editing"]
    },
  ];

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const filteredApplicants = applicants.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         app.studentNumber.includes(searchQuery);
    const matchesStatus = filterStatus === "all" || app.status === filterStatus;
    const matchesPosition = selectedPosition === "all" || app.position === selectedPosition;
    return matchesSearch && matchesStatus && matchesPosition;
  });

  const topCandidates = [...applicants].sort((a, b) => b.aiScore - a.aiScore).slice(0, 3);

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2" data-testid="text-page-title">View Applicants</h1>
          <p className="text-muted-foreground">Review and manage candidate applications</p>
        </div>
        <Button variant="outline" data-testid="button-export">
          <Download className="w-4 h-4 mr-2" />
          Export List
        </Button>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all" data-testid="tab-all">All Applicants</TabsTrigger>
          <TabsTrigger value="top" data-testid="tab-top">Top Ranked</TabsTrigger>
        </TabsList>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or student number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
          <Select value={selectedPosition} onValueChange={setSelectedPosition}>
            <SelectTrigger className="w-full md:w-[200px]" data-testid="select-position">
              <SelectValue placeholder="Position" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Positions</SelectItem>
              <SelectItem value="Mathematics Tutor">Mathematics Tutor</SelectItem>
              <SelectItem value="Computer Science Assistant">Computer Science Assistant</SelectItem>
              <SelectItem value="Physics Lab Assistant">Physics Lab Assistant</SelectItem>
              <SelectItem value="English Writing Tutor">English Writing Tutor</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full md:w-[200px]" data-testid="select-status">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="submitted">Submitted</SelectItem>
              <SelectItem value="under_review">Under Review</SelectItem>
              <SelectItem value="shortlisted">Shortlisted</SelectItem>
              <SelectItem value="interview_scheduled">Interview Scheduled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium">Candidate</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Position</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">AI Score</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">GPA</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Applied</th>
                      <th className="px-4 py-3 text-right text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredApplicants.map((app) => (
                      <tr key={app.id} className="border-b last:border-0 hover-elevate" data-testid={`row-applicant-${app.id}`}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="text-xs">{getInitials(app.name)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium text-sm">{app.name}</div>
                              <div className="text-xs text-muted-foreground">{app.studentNumber}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-sm">{app.position}</div>
                          <div className="text-xs text-muted-foreground">{app.department}</div>
                        </td>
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
                        <td className="px-4 py-3 text-sm font-medium">{app.gpa}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {new Date(app.appliedDate).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="sm" data-testid={`button-view-${app.id}`}>
                                <FileText className="w-4 h-4 mr-1" />
                                View
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>{app.name}</DialogTitle>
                                <DialogDescription>{app.studentNumber} • {app.email}</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <p className="text-sm font-medium mb-1">Position Applied</p>
                                    <p className="text-sm text-muted-foreground">{app.position}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium mb-1">Department</p>
                                    <p className="text-sm text-muted-foreground">{app.department}</p>
                                  </div>
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                  <div>
                                    <p className="text-sm font-medium mb-1">AI Score</p>
                                    <p className="text-lg font-semibold">{app.aiScore}%</p>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium mb-1">GPA</p>
                                    <p className="text-lg font-semibold">{app.gpa}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium mb-1">Status</p>
                                    <StatusBadge status={app.status} />
                                  </div>
                                </div>
                                <div>
                                  <p className="text-sm font-medium mb-2">Experience</p>
                                  <p className="text-sm text-muted-foreground">{app.experience}</p>
                                </div>
                                <div>
                                  <p className="text-sm font-medium mb-2">Skills</p>
                                  <div className="flex flex-wrap gap-2">
                                    {app.skills.map((skill, idx) => (
                                      <Badge key={idx} variant="secondary">{skill}</Badge>
                                    ))}
                                  </div>
                                </div>
                                <div className="flex gap-2 pt-4">
                                  <Button size="sm">Shortlist</Button>
                                  <Button size="sm" variant="outline">Schedule Interview</Button>
                                  <Button size="sm" variant="ghost">Download CV</Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="top" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5 text-primary" />
                Top 3 AI-Ranked Candidates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {topCandidates.map((candidate, idx) => (
                <div key={candidate.id} className="p-4 border rounded-md space-y-3 hover-elevate" data-testid={`top-candidate-${idx}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-semibold text-sm">
                        {idx + 1}
                      </div>
                      <Avatar className="h-10 w-10">
                        <AvatarFallback>{getInitials(candidate.name)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{candidate.name}</p>
                        <p className="text-sm text-muted-foreground">{candidate.studentNumber}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{candidate.aiScore}%</p>
                      <p className="text-xs text-muted-foreground">AI Score</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Position</p>
                      <p className="font-medium">{candidate.position}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">GPA</p>
                      <p className="font-medium">{candidate.gpa}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Status</p>
                      <StatusBadge status={candidate.status} />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.map((skill, skillIdx) => (
                      <Badge key={skillIdx} variant="outline" className="text-xs">{skill}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">View Profile</Button>
                    <Button size="sm">Schedule Interview</Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
