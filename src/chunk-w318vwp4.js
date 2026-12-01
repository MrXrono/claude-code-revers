// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d3 } from "/$bunfs/root/chunk-qn9sm9c1.js";
var Q_t = "GetGoal",
  sVl = `Read the session goal, the stop check set by /goal or ${d3}, and the evaluator's last reason it isn't met`,
  iVl = "Read the /goal stop check's condition and the evaluator's last reason it isn't met",
  aVl =
    "Read the session goal \u2014 the stop check that keeps you working until a separate evaluator confirms its condition is met \u2014 and the evaluator's last reason it isn't met. Says so when no goal is active. Use this when you have lost track of the goal, for example after the conversation was summarized.";
export { Q_t, sVl, iVl, aVl };
