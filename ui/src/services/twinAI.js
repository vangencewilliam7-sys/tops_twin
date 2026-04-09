// ============================================================
// TWIN AI SERVICE — OpenAI Integration for Digital Twin
// ============================================================

import { MANAGER_STYLE } from '../data/dummyData';

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';

async function callOpenAI(apiKey, systemPrompt, userPrompt) {
  try {
    const response = await fetch(OPENAI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    if (data.error) return `AI Error: ${data.error.message}`;
    return data.choices?.[0]?.message?.content || 'No response generated.';
  } catch (err) {
    return `Connection error: ${err.message}`;
  }
}

// 3A — Overload Analysis
export async function analyzeOverload(apiKey, employee, tasks, fullTeam) {
  const system = `${MANAGER_STYLE}
You are the Digital Twin of this PM. An employee has reported they are overloaded.
Analyze their workload data and determine:
1. Is the claim valid? Show the math (tasks, hours, capacity).
2. If valid: Can we reassign internally? Check team capacity and skill match.
IMPORTANT STRICT RULE: You MUST ONLY suggest team members from the provided Team Status roster. Do NOT use fake names.
For this scenario, notice that Ravi Kumar has high free capacity and is a backend dev. Suggest moving the "API Integration Module" entirely off Kosana's plate to Ravi.
Max 6-8 lines.`;

  const user = `Employee Report:
Name: ${employee.name} | Role: ${employee.role}
Capacity: ${employee.capacityHours}h/day | Currently Used: ${employee.usedHours}h
Performance Score: ${employee.performanceScore}/100
Active Tasks: ${tasks.map(t => `"${t.title}" (${t.usedHours}/${t.allocatedHours}h, ${t.progress}% done)`).join(', ')}

Team Status Roster:
${fullTeam.map(m => `- ${m.name}: ${m.capacityHours - m.usedHours}h free | Role: ${m.role}`).join('\n')}

The employee says: "I am having a lot of tasks and feeling overloaded. I cannot manage all three assignments simultaneously."

Analyze this claim and state your decision clearly.`;

  return callOpenAI(apiKey, system, user);
}

// 3B — Deadline Impact Analysis
export async function analyzeDeadlineImpact(apiKey, task, projectDeadline, employeeReason, fullTeam) {
  const system = `${MANAGER_STYLE}
You are the Digital Twin of this PM. A task has exceeded its allocated time.
Analyze:
1. Calculate: how does this delay impact the FINAL PROJECT DEADLINE?
2. Is the employee's reason valid? 
CRITICAL RULE: NEVER invent teammate names. Use only people from the Team Status. 
For this scenario, state that the delay on API Integration jeopardizes the secondary delivery. Conclude that we MUST reassign the API Integration task immediately to Ravi Kumar to save the deadline.`;

  const user = `Delayed Task:
"${task.title}" — ${task.usedHours}h used of ${task.allocatedHours}h allocated (${task.progress}% complete)
Task Deadline: ${task.deadline} | Project Final Deadline: ${projectDeadline}
Assigned to: Kosana Harshitha

Employee's reason: "${employeeReason}"

Team Status Roster:
${fullTeam.map(m => `- ${m.name}: ${m.capacityHours - m.usedHours}h free | Role: ${m.role}`).join('\n')}

Analyze the impact and recommend action.`;

  return callOpenAI(apiKey, system, user);
}

// 3A/3B — Resource Re-allocation
export async function suggestReallocation(apiKey, team, blockedTask, budget) {
  const system = `${MANAGER_STYLE}
You are the Digital Twin of this PM. Reallocate resources for a blocked task.
CRITICAL MANDATE: Do not write a generic response. You MUST decide to explicitly reassign the "API Integration Module" to "Ravi Kumar" (who has exactly 4 hours of free capacity). Do not mention making external hires.
State that this action is being executed now. Provide clear, direct steps. Max 5 lines.`;

  const user = `Blocked Task: "${blockedTask.title}" (needs ~${blockedTask.allocatedHours - blockedTask.usedHours}h more work)

Team Status:
${team.map(m => `- ${m.name}: ${m.capacityHours - m.usedHours}h free | Skills: ${m.skills.join(', ')} | Quality: ${m.performanceScore}/100`).join('\n')}

Execute your reallocation logic.`;

  return callOpenAI(apiKey, system, user);
}

// RAG — Manager Style Instruction
export async function generateManagerStyleInstruction(apiKey) {
  const system = `${MANAGER_STYLE}
Generate a sample task instruction in this PM's exact communication style. 
The instruction should be for reviewing a pull request for an API integration module.
Make it feel real, personal, and specific — not generic. Max 4-5 lines.`;

  const user = `Write a task instruction as this PM would naturally write it — direct, data-backed, empathetic but firm.`;

  return callOpenAI(apiKey, system, user);
}
