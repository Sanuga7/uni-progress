function App() {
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

  // Hardcoded progress array
  const progress = {
    "Computer Hardware & Networking": { assignmentsDone: 3, examsDone: 1 },
    "Database Management System I": { assignmentsDone: 4, examsDone: 1 },
    "Empirical Approach for Business Behaviour Analysis in BPM": { assignmentsDone: 0, examsDone: 0 },
    "Handheld Device Programming I": { assignmentsDone: 0, examsDone: 0 },
    "Mathematics for Computer Science I": { assignmentsDone: 0, examsDone: 0 },
    "Object Oriented Programming Concepts I": { assignmentsDone: 2, examsDone: 0 },
    "Object Oriented Programming Concepts II": { assignmentsDone: 0, examsDone: 0 },
    "Research Methodology": { assignmentsDone: 0, examsDone: 0 },
    "Robotics Application Development and IoT": { assignmentsDone: 0, examsDone: 1 },
    "Software Application Development": { assignmentsDone: 1, examsDone: 1 },
    "Software Engineering I (OOSAD)": { assignmentsDone: 3, examsDone: 1 },
    "Software Project": { assignmentsDone: 0, examsDone: 0 },
    "Web Programming I": { assignmentsDone: 1, examsDone: 2 },
  };

  // Hardcoded completion status: 1 = complete, 0 = incomplete
  const subjectStatus = {
    "Computer Hardware & Networking": 1,
    "Database Management System I": 1,
    "Empirical Approach for Business Behaviour Analysis in BPM": 0,
    "Handheld Device Programming I": 0,
    "Mathematics for Computer Science I": 1,
    "Object Oriented Programming Concepts I": 1,
    "Object Oriented Programming Concepts II": 1,
    "Research Methodology": 0,
    "Robotics Application Development and IoT": 0,
    "Software Application Development": 1,
    "Software Engineering I (OOSAD)": 1,
    "Software Project": 0,
    "Web Programming I": 1,
  };

  const totals = Object.entries(subjectsData).reduce(
    (acc, [subject, vals]) => {
      acc.done += (progress[subject]?.assignmentsDone || 0) + (progress[subject]?.examsDone || 0);
      acc.total += vals.assignmentsTotal + vals.examsTotal;
      return acc;
    },
    { done: 0, total: 0 }
  );

  const overallProgress = totals.total > 0 ? (totals.done / totals.total) * 100 : 0;

  return (
    <div className="min-h-screen p-6 bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100">
      {/* Dashboard Summary */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          University Progress Tracker
        </h1>
        <p className="text-lg text-gray-700">
          Overall Progress: {totals.done}/{totals.total} {Math.round(overallProgress)}% completed
        </p>
        <div className="w-full bg-gray-300 rounded-full h-3 mt-2">
          <div
            className="bg-purple-500 h-3 rounded-full"
            style={{ width: `${overallProgress}%` }}
          ></div>
        </div>
      </div>

      {/* Subject Cards */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        {Object.entries(subjectsData).map(([subject, vals]) => {
          const subjProgress = progress[subject] || { assignmentsDone: 0, examsDone: 0 };
          const isComplete = subjectStatus[subject] === 1;

          return (
            <div
              key={subject}
              className="shadow-lg rounded-2xl bg-white/90 border border-purple-200 p-4"
            >
              <h2 className="text-lg font-semibold text-purple-800 mb-2">{subject}</h2>

              {/* Assignments */}
              {vals.assignmentsTotal > 0 && (
                <div className="mb-4">
                  <p className="font-medium text-gray-800">
                    Assignments: {subjProgress.assignmentsDone} done, {vals.assignmentsTotal - subjProgress.assignmentsDone} left
                  </p>
                  <div className="w-full bg-purple-200 rounded-full h-2 mt-1">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{
                        width: `${(subjProgress.assignmentsDone / vals.assignmentsTotal) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Exams */}
              {vals.examsTotal > 0 && (
                <div>
                  <p className="font-medium text-gray-800">
                    Exams: {subjProgress.examsDone} done, {vals.examsTotal - subjProgress.examsDone} left
                  </p>
                  <div className="w-full bg-blue-200 rounded-full h-2 mt-1">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{
                        width: `${(subjProgress.examsDone / vals.examsTotal) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Completion Status */}
              {isComplete && (
                <p className="mt-2 text-green-700 font-semibold">✅ Subject Completed!</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
