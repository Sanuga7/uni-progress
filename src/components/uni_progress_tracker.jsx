import { useState } from "react";

// Subjects with real assignments/exams (based on your data)
const subjectsData = {
  "Computer Hardware & Networking": { assignmentsTotal: 5, examsTotal: 1 },
  "Database Management System I": { assignmentsTotal: 4, examsTotal: 1 },
  "Empirical Approach for Business Behaviour Analysis in BPM": { assignmentsTotal: 19, examsTotal: 0 },
  "Handheld Device Programming I": { assignmentsTotal: 6, examsTotal: 2 },
  "Mathematics for Computer Science I": { assignmentsTotal: 1, examsTotal: 1 },
  "Object Oriented Programming Concepts I": { assignmentsTotal: 3, examsTotal: 1 },
  "Object Oriented Programming Concepts II": { assignmentsTotal: 0, examsTotal: 1 },
  "Research Methodology": { assignmentsTotal: 1, examsTotal: 0 },
  "Robotics Application Development and IoT": { assignmentsTotal: 0, examsTotal: 5 },
  "Software Application Development": { assignmentsTotal: 3, examsTotal: 3 },
  "Software Engineering I (OOSAD)": { assignmentsTotal: 5, examsTotal: 1 },
  "Software Project": { assignmentsTotal: 1, examsTotal: 0 },
  "Web Programming I": { assignmentsTotal: 1, examsTotal: 2 },
};

export default function UniProgressTracker() {
  const [progress, setProgress] = useState(
    Object.entries(subjectsData).reduce((acc, [subj, vals]) => {
      acc[subj] = {
        assignmentsDone: 0,
        assignmentsTotal: vals.assignmentsTotal,
        examsDone: 0,
        examsTotal: vals.examsTotal,
      };
      return acc;
    }, {})
  );

  const updateProgress = (subject, field, delta) => {
    setProgress(prev => ({
      ...prev,
      [subject]: {
        ...prev[subject],
        [field]: Math.max(0, prev[subject][field] + delta)
      }
    }));
  };

  // Calculate overall progress
  const totals = Object.values(progress).reduce(
    (acc, subj) => {
      acc.done += subj.assignmentsDone + subj.examsDone;
      acc.total += subj.assignmentsTotal + subj.examsTotal;
      return acc;
    },
    { done: 0, total: 0 }
  );
  const overallProgress = totals.total ? (totals.done / totals.total) * 100 : 0;

  return (
    <div className="min-h-screen p-6 bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100">
      {/* Dashboard Summary */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">University Progress Tracker</h1>
        <p className="text-lg text-gray-700">Overall Progress: {totals.done}/{totals.total}</p>
        <Progress value={overallProgress} className="h-3 bg-gray-300" />
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {Object.keys(progress).map(subject => {
          const subj = progress[subject];
          const assignmentsProgress = subj.assignmentsTotal
            ? (subj.assignmentsDone / subj.assignmentsTotal) * 100
            : 0;
          const examsProgress = subj.examsTotal
            ? (subj.examsDone / subj.examsTotal) * 100
            : 0;

          return (
            <Card key={subject} className="shadow-lg rounded-2xl bg-white/90 border border-purple-200">
              <CardContent className="p-4">
                <h2 className="text-lg font-semibold text-purple-800 mb-2">{subject}</h2>

                {/* Assignments Section */}
                {subj.assignmentsTotal > 0 && (
                  <div className="mb-4">
                    <p className="font-medium text-gray-800">Assignments: {subj.assignmentsDone}/{subj.assignmentsTotal}</p>
                    <Progress value={assignmentsProgress} className="h-2 bg-purple-200" />
                    <div className="flex gap-2 mt-2">
                      <Button size="sm" variant="secondary" className="bg-green-500 text-white hover:bg-green-600" onClick={() => updateProgress(subject, "assignmentsDone", 1)}>+Done</Button>
                      <Button size="sm" variant="secondary" className="bg-red-500 text-white hover:bg-red-600" onClick={() => updateProgress(subject, "assignmentsDone", -1)}>-Undo</Button>
                    </div>
                  </div>
                )}

                {/* Exams Section */}
                {subj.examsTotal > 0 && (
                  <div>
                    <p className="font-medium text-gray-800">Exams: {subj.examsDone}/{subj.examsTotal}</p>
                    <Progress value={examsProgress} className="h-2 bg-blue-200" />
                    <div className="flex gap-2 mt-2">
                      <Button size="sm" variant="secondary" className="bg-blue-500 text-white hover:bg-blue-600" onClick={() => updateProgress(subject, "examsDone", 1)}>+Done</Button>
                      <Button size="sm" variant="secondary" className="bg-red-500 text-white hover:bg-red-600" onClick={() => updateProgress(subject, "examsDone", -1)}>-Undo</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
