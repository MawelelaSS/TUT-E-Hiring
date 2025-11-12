import { useState } from "react";
import JobCard from "@/components/JobCard";
import EmptyState from "@/components/EmptyState";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal } from "lucide-react";
import emptyJobsImage from '@assets/generated_images/Empty_jobs_board_illustration_56c45051.png';

export default function BrowseJobs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  // TODO: Remove mock data
  const jobs = [
    {
      id: "1",
      title: "Mathematics Tutor",
      department: "Faculty of Science",
      positionType: "Tutor",
      requirements: ["Average of 70% or higher in Mathematics", "Completed at least second year", "Strong communication skills"],
      deadline: "2025-12-31",
      postedDate: "2025-11-01"
    },
    {
      id: "2",
      title: "Computer Science Assistant",
      department: "Faculty of ICT",
      positionType: "Student Assistant",
      requirements: ["Programming skills in Java/Python", "GPA 3.0 or higher", "Available 10 hours per week"],
      deadline: "2025-12-25",
      postedDate: "2025-11-05"
    },
    {
      id: "3",
      title: "Physics Lab Assistant",
      department: "Faculty of Science",
      positionType: "Lab Assistant",
      requirements: ["Strong understanding of physics concepts", "Laboratory safety training", "Attention to detail"],
      deadline: "2025-12-20",
      postedDate: "2025-11-03"
    },
    {
      id: "4",
      title: "English Writing Tutor",
      department: "Faculty of Humanities",
      positionType: "Tutor",
      requirements: ["Excellent written and verbal English", "Average of 65% or higher", "Patience and empathy"],
      deadline: "2026-01-15",
      postedDate: "2025-11-07"
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment = selectedDepartment === "all" || job.department === selectedDepartment;
    const matchesType = selectedType === "all" || job.positionType === selectedType;
    return matchesSearch && matchesDepartment && matchesType;
  });

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2" data-testid="text-page-title">Browse Available Positions</h1>
        <p className="text-muted-foreground">Find and apply to student assistant and tutor opportunities</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search jobs by title or department..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-jobs"
          />
        </div>
        <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
          <SelectTrigger className="w-full md:w-[200px]" data-testid="select-department">
            <SelectValue placeholder="Department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="Faculty of Science">Faculty of Science</SelectItem>
            <SelectItem value="Faculty of ICT">Faculty of ICT</SelectItem>
            <SelectItem value="Faculty of Humanities">Faculty of Humanities</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger className="w-full md:w-[200px]" data-testid="select-type">
            <SelectValue placeholder="Position Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Tutor">Tutor</SelectItem>
            <SelectItem value="Student Assistant">Student Assistant</SelectItem>
            <SelectItem value="Lab Assistant">Lab Assistant</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground" data-testid="text-results-count">
          {filteredJobs.length} position{filteredJobs.length !== 1 ? 's' : ''} found
        </p>
        <Button variant="outline" size="sm">
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          More Filters
        </Button>
      </div>

      {filteredJobs.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              {...job}
              onApply={(id) => console.log('Apply to job:', id)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          image={emptyJobsImage}
          title="No jobs found"
          description="Try adjusting your search or filters to find more positions."
          action={<Button variant="outline" onClick={() => {
            setSearchQuery("");
            setSelectedDepartment("all");
            setSelectedType("all");
          }}>Clear Filters</Button>}
        />
      )}
    </div>
  );
}
