/**
 * Rule-based matching score for RozgarNow demo.
 * Computes a transparent 0-99% score from worker profile vs job attributes.
 */
export function computeJobMatch(job, workerProfile) {
  let score = 45;
  const reasons = [];

  const workerSkills = (workerProfile?.skills || []).map((s) => s.toLowerCase());
  const jobCategory = (job.category || '').toLowerCase();
  const jobSkills = (job.skills || []).map((s) => s.toLowerCase());

  const hasCategoryMatch = workerSkills.includes(jobCategory);
  const hasSkillOverlap = jobSkills.some((js) =>
    workerSkills.some((ws) => js.includes(ws) || ws.includes(js))
  );

  if (hasCategoryMatch || hasSkillOverlap) {
    score += 30;
    reasons.push('Skills match');
  } else {
    reasons.push('Open to nearby workers');
  }

  if (job.distanceKm <= 1.5) {
    score += 15;
    reasons.push(`${job.distanceKm} km away (Very close)`);
  } else if (job.distanceKm <= 3.0) {
    score += 10;
    reasons.push(`${job.distanceKm} km away`);
  } else {
    score += 4;
    reasons.push(`${job.distanceKm} km away`);
  }

  const expectedWage = Number(workerProfile?.expectedWage || 600);
  if (job.wage >= expectedWage) {
    score += 9;
    reasons.push('Meets wage preference');
  } else if (job.wage >= expectedWage * 0.8) {
    score += 4;
  }

  return {
    score: Math.min(99, Math.max(52, score)),
    reasons,
  };
}
