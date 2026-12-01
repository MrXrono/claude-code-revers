// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, Kr, Fut, Ufe, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { L2a, H2a, iis, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { o, T, M, x, j, I, Te, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { Kt, gxd } from "/$bunfs/root/chunk-h56r03bj.js";
import { Wb } from "/$bunfs/root/chunk-qgt4bfek.js";
import { uc } from "/$bunfs/root/chunk-y7w6vvz5.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var vsi = {
  "//": "Hand-maintained baked-in model catalog \u2014 the source of truth for per-model provider IDs and metadata. On model launch add one entry to `models` below; `bun run generate:model-catalog` validates this file against the schema and formats it.",
  schema_version: 1,
  pricing_tiers: {
    tier_2_10: {
      input: 2,
      output: 10,
      cache_write_5m: 2.5,
      cache_write_1h: 4,
      cache_read: 0.2,
      web_search: 0.01,
    },
    tier_2_10_cache_read_0_10: {
      input: 2,
      output: 10,
      cache_write_5m: 2.5,
      cache_write_1h: 4,
      cache_read: 0.1,
      web_search: 0.01,
    },
    tier_3_15: {
      input: 3,
      output: 15,
      cache_write_5m: 3.75,
      cache_write_1h: 6,
      cache_read: 0.3,
      web_search: 0.01,
    },
    tier_5_25: {
      input: 5,
      output: 25,
      cache_write_5m: 6.25,
      cache_write_1h: 10,
      cache_read: 0.5,
      web_search: 0.01,
    },
    tier_15_75: {
      input: 15,
      output: 75,
      cache_write_5m: 18.75,
      cache_write_1h: 30,
      cache_read: 1.5,
      web_search: 0.01,
    },
    tier_10_50: {
      input: 10,
      output: 50,
      cache_write_5m: 12.5,
      cache_write_1h: 20,
      cache_read: 1,
      web_search: 0.01,
    },
    tier_10_50_cache_read_0_25: {
      input: 10,
      output: 50,
      cache_write_5m: 12.5,
      cache_write_1h: 20,
      cache_read: 0.25,
      web_search: 0.01,
    },
    tier_4_20_cache_read_0_20: {
      input: 4,
      output: 20,
      cache_write_5m: 5,
      cache_write_1h: 8,
      cache_read: 0.2,
      web_search: 0.01,
    },
    tier_8_40_cache_read_0_20: {
      input: 8,
      output: 40,
      cache_write_5m: 10,
      cache_write_1h: 16,
      cache_read: 0.2,
      web_search: 0.01,
    },
    haiku_35: {
      input: 0.8,
      output: 4,
      cache_write_5m: 1,
      cache_write_1h: 1.6,
      cache_read: 0.08,
      web_search: 0.01,
    },
    haiku_45: {
      input: 1,
      output: 5,
      cache_write_5m: 1.25,
      cache_write_1h: 2,
      cache_read: 0.1,
      web_search: 0.01,
    },
    haiku_55: {
      input: 0.1,
      output: 0.5,
      cache_write_5m: 0.125,
      cache_write_1h: 0.2,
      cache_read: 0.01,
      web_search: 0.01,
      long_prompt: {
        above_prompt_tokens: 1e5,
        input: 0.5,
        output: 2.5,
        cache_write_5m: 0.625,
        cache_write_1h: 1,
        cache_read: 0.05,
      },
    },
  },
  models: [
    {
      id: "claude-3-5-haiku",
      family: "haiku",
      display_name: "Haiku 3.5",
      provider_ids: {
        first_party: "claude-3-5-haiku-20241022",
        bedrock: "us.anthropic.claude-3-5-haiku-20241022-v1:0",
        vertex: "claude-3-5-haiku@20241022",
        foundry: "claude-3-5-haiku",
        anthropic_aws: "claude-3-5-haiku-20241022",
        anthropic_google_cloud: null,
        mantle: null,
        gateway: "claude-3-5-haiku-20241022",
      },
      eager_input_streaming: { vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_3_5_HAIKU",
      max_output_tokens: { default: 8192, upper: 8192 },
      pricing: "haiku_35",
      capabilities: ["total_tokens_reminder", "tool_loaded_text"],
    },
    {
      id: "claude-haiku-4-5",
      family: "haiku",
      display_name: "Haiku 4.5",
      knowledge_cutoff: "February 2025",
      provider_ids: {
        first_party: "claude-haiku-4-5-20251001",
        bedrock: "us.anthropic.claude-haiku-4-5-20251001-v1:0",
        vertex: "claude-haiku-4-5@20251001",
        foundry: "claude-haiku-4-5",
        anthropic_aws: "claude-haiku-4-5-20251001",
        anthropic_google_cloud: "claude-haiku-4-5-20251001",
        mantle: "anthropic.claude-haiku-4-5",
        gateway: "claude-haiku-4-5-20251001",
      },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_HAIKU_4_5",
      context: { window: 200000, supports_1m_suffix: !0 },
      max_output_tokens: { default: 32000, upper: 64000 },
      pricing: "haiku_45",
      capabilities: ["context_management", "total_tokens_reminder", "tool_loaded_text"],
      advisor_rank: 1,
    },
    {
      id: "claude-haiku-5-5",
      family: "haiku",
      display_name: "Haiku 5.5",
      knowledge_cutoff: "June 2026",
      provider_ids: {
        first_party: "claude-haiku-5-5",
        bedrock: "us.anthropic.claude-haiku-5-5",
        vertex: "claude-haiku-5-5",
        foundry: "claude-haiku-5-5",
        anthropic_aws: "claude-haiku-5-5",
        anthropic_google_cloud: "claude-haiku-5-5",
        mantle: "anthropic.claude-haiku-5-5",
      },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_HAIKU_5_5",
      fallback_3p: "claude-haiku-4-5",
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0 },
      max_output_tokens: { default: 128000, upper: 128000 },
      pricing: "haiku_55",
      capabilities: [
        "effort",
        "max_effort",
        "xhigh_effort",
        "adaptive_thinking",
        "mid_conv_tool_change",
        "context_management",
        "rejects_disabled_thinking",
        "per_turn_effort",
        "lean_prompt",
        "org_locked_thinking",
        "haiku_5_5_early_stopping_guidance",
        "total_tokens_reminder",
        "tool_loaded_text",
      ],
      default_effort: "medium",
      effort_cost_index: { low: 0.38, medium: 0.52, high: 1, xhigh: 2.03, max: 4.34 },
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 4,
    },
    {
      id: "claude-3-5-sonnet",
      family: "sonnet",
      display_name: "Sonnet 3.5",
      provider_ids: {
        first_party: "claude-3-5-sonnet-20241022",
        bedrock: "us.anthropic.claude-3-5-sonnet-20241022-v2:0",
        vertex: "claude-3-5-sonnet-v2@20241022",
        foundry: "claude-3-5-sonnet",
        anthropic_aws: "claude-3-5-sonnet-20241022",
        anthropic_google_cloud: null,
        mantle: null,
        gateway: "claude-3-5-sonnet-20241022",
      },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_3_5_SONNET",
      max_output_tokens: { default: 8192, upper: 8192 },
      pricing: "tier_3_15",
      capabilities: ["total_tokens_reminder", "tool_loaded_text"],
    },
    {
      id: "claude-3-7-sonnet",
      family: "sonnet",
      display_name: "Sonnet 3.7",
      provider_ids: {
        first_party: "claude-3-7-sonnet-20250219",
        bedrock: "us.anthropic.claude-3-7-sonnet-20250219-v1:0",
        vertex: "claude-3-7-sonnet@20250219",
        foundry: "claude-3-7-sonnet",
        anthropic_aws: "claude-3-7-sonnet-20250219",
        anthropic_google_cloud: null,
        mantle: null,
        gateway: "claude-3-7-sonnet-20250219",
      },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_3_7_SONNET",
      max_output_tokens: { default: 32000, upper: 64000 },
      pricing: "tier_3_15",
      capabilities: ["total_tokens_reminder", "tool_loaded_text"],
    },
    {
      id: "claude-sonnet-4-0",
      family: "sonnet",
      display_name: "Sonnet 4",
      knowledge_cutoff: "January 2025",
      provider_ids: {
        first_party: "claude-sonnet-4-20250514",
        bedrock: "us.anthropic.claude-sonnet-4-20250514-v1:0",
        vertex: "claude-sonnet-4@20250514",
        foundry: "claude-sonnet-4",
        anthropic_aws: "claude-sonnet-4-20250514",
        anthropic_google_cloud: null,
        mantle: null,
        gateway: "claude-sonnet-4-20250514",
      },
      eager_input_streaming: { vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_4_0_SONNET",
      context: {
        window: 200000,
        maximum_window: 1e6,
        supports_1m_beta: !0,
        clamp_long_context_without_beta: !0,
        supports_1m_suffix: !0,
      },
      max_output_tokens: { default: 32000, upper: 64000 },
      pricing: "tier_3_15",
      capabilities: ["context_management", "total_tokens_reminder", "tool_loaded_text"],
    },
    {
      id: "claude-sonnet-4-5",
      family: "sonnet",
      display_name: "Sonnet 4.5",
      knowledge_cutoff: "January 2025",
      provider_ids: {
        first_party: "claude-sonnet-4-5-20250929",
        bedrock: "us.anthropic.claude-sonnet-4-5-20250929-v1:0",
        vertex: "claude-sonnet-4-5@20250929",
        foundry: "claude-sonnet-4-5",
        anthropic_aws: "claude-sonnet-4-5-20250929",
        anthropic_google_cloud: "claude-sonnet-4-5-20250929",
        mantle: null,
        gateway: "claude-sonnet-4-5-20250929",
      },
      eager_input_streaming: { vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_4_5_SONNET",
      fallback_3p: "claude-sonnet-4-0",
      context: {
        window: 200000,
        maximum_window: 1e6,
        supports_1m_beta: !0,
        clamp_long_context_without_beta: !0,
        supports_1m_suffix: !0,
      },
      max_output_tokens: { default: 32000, upper: 64000 },
      pricing: "tier_3_15",
      capabilities: ["context_management", "total_tokens_reminder", "tool_loaded_text"],
    },
    {
      id: "claude-sonnet-4-6",
      family: "sonnet",
      display_name: "Sonnet 4.6",
      knowledge_cutoff: "August 2025",
      provider_ids: {
        first_party: "claude-sonnet-4-6",
        bedrock: "us.anthropic.claude-sonnet-4-6",
        vertex: "claude-sonnet-4-6",
        foundry: "claude-sonnet-4-6",
        anthropic_aws: "claude-sonnet-4-6",
        anthropic_google_cloud: "claude-sonnet-4-6",
        mantle: null,
        gateway: "claude-sonnet-4-6",
      },
      eager_input_streaming: { bedrock: !0, vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_4_6_SONNET",
      fallback_3p: "claude-sonnet-4-5",
      context: {
        window: 200000,
        maximum_window: 1e6,
        supports_1m_beta: !0,
        supports_1m_suffix: !0,
      },
      max_output_tokens: { default: 32000, upper: 128000 },
      pricing: "tier_3_15",
      capabilities: [
        "effort",
        "max_effort",
        "adaptive_thinking",
        "context_management",
        "total_tokens_reminder",
        "tool_loaded_text",
      ],
      advisor_rank: 2,
    },
    {
      id: "claude-sonnet-5",
      family: "sonnet",
      display_name: "Sonnet 5",
      knowledge_cutoff: "January 2026",
      provider_ids: {
        first_party: "claude-sonnet-5",
        bedrock: "us.anthropic.claude-sonnet-5",
        vertex: "claude-sonnet-5",
        foundry: "claude-sonnet-5",
        anthropic_aws: "claude-sonnet-5",
        anthropic_google_cloud: "claude-sonnet-5",
        mantle: "anthropic.claude-sonnet-5",
        gateway: "claude-sonnet-5",
      },
      eager_input_streaming: { bedrock: !0, vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_5_SONNET",
      fallback_3p: "claude-sonnet-4-6",
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0 },
      max_output_tokens: { default: 64000, upper: 128000 },
      pricing: "tier_2_10",
      capabilities: [
        "effort",
        "max_effort",
        "xhigh_effort",
        "adaptive_thinking",
        "context_management",
        "total_tokens_reminder",
        "tool_loaded_text",
      ],
      default_effort: "high",
      effort_cost_index: { low: 0.47, medium: 0.74, high: 1, xhigh: 2.41, max: 5.59 },
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 4,
    },
    {
      id: "claude-sonnet-5-5",
      family: "sonnet",
      display_name: "Sonnet 5.5",
      knowledge_cutoff: "June 2026",
      provider_ids: {
        first_party: "claude-sonnet-5-5",
        bedrock: "us.anthropic.claude-sonnet-5-5",
        vertex: "claude-sonnet-5-5",
        foundry: "claude-sonnet-5-5",
        anthropic_aws: "claude-sonnet-5-5",
        anthropic_google_cloud: "claude-sonnet-5-5",
        mantle: "anthropic.claude-sonnet-5-5",
        gateway: "claude-sonnet-5-5",
      },
      eager_input_streaming: { bedrock: !0, vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_5_5_SONNET",
      fallback_3p: "claude-sonnet-5",
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0 },
      max_output_tokens: { default: 128000, upper: 128000 },
      pricing: "tier_2_10_cache_read_0_10",
      capabilities: [
        "effort",
        "max_effort",
        "xhigh_effort",
        "adaptive_thinking",
        "mid_conv_tool_change",
        "context_management",
        "rejects_disabled_thinking",
        "per_turn_effort",
        "per_turn_timing",
        "lean_prompt",
        "refusal_fallback",
        "silent_turn_reminder",
        "org_locked_thinking",
        "tool_loaded_text",
      ],
      default_effort: "medium",
      effort_cost_index: { low: 0.49, medium: 0.54, high: 1, xhigh: 1.87, max: 5.5 },
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 6,
    },
    {
      id: "claude-opus-4-0",
      family: "opus",
      display_name: "Opus 4",
      knowledge_cutoff: "January 2025",
      provider_ids: {
        first_party: "claude-opus-4-20250514",
        bedrock: "us.anthropic.claude-opus-4-20250514-v1:0",
        vertex: "claude-opus-4@20250514",
        foundry: "claude-opus-4",
        anthropic_aws: "claude-opus-4-20250514",
        anthropic_google_cloud: null,
        mantle: null,
        gateway: "claude-opus-4-20250514",
      },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_4_0_OPUS",
      context: { window: 200000, supports_1m_suffix: !0 },
      max_output_tokens: { default: 32000, upper: 32000 },
      pricing: "tier_15_75",
      capabilities: ["context_management", "total_tokens_reminder", "tool_loaded_text"],
    },
    {
      id: "claude-opus-4-1",
      family: "opus",
      display_name: "Opus 4.1",
      knowledge_cutoff: "January 2025",
      provider_ids: {
        first_party: "claude-opus-4-1-20250805",
        bedrock: "us.anthropic.claude-opus-4-1-20250805-v1:0",
        vertex: "claude-opus-4-1@20250805",
        foundry: "claude-opus-4-1",
        anthropic_aws: "claude-opus-4-1-20250805",
        anthropic_google_cloud: null,
        mantle: null,
        gateway: "claude-opus-4-1-20250805",
      },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_4_1_OPUS",
      context: { window: 200000, supports_1m_suffix: !0 },
      max_output_tokens: { default: 32000, upper: 32000 },
      pricing: "tier_15_75",
      capabilities: ["context_management", "total_tokens_reminder", "tool_loaded_text"],
    },
    {
      id: "claude-opus-4-5",
      family: "opus",
      display_name: "Opus 4.5",
      knowledge_cutoff: "May 2025",
      provider_ids: {
        first_party: "claude-opus-4-5-20251101",
        bedrock: "us.anthropic.claude-opus-4-5-20251101-v1:0",
        vertex: "claude-opus-4-5@20251101",
        foundry: "claude-opus-4-5",
        anthropic_aws: "claude-opus-4-5-20251101",
        anthropic_google_cloud: "claude-opus-4-5-20251101",
        mantle: null,
        gateway: "claude-opus-4-5-20251101",
      },
      eager_input_streaming: { vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_4_5_OPUS",
      fallback_3p: "claude-opus-4-1",
      context: { window: 200000, supports_1m_suffix: !0 },
      max_output_tokens: { default: 32000, upper: 64000 },
      pricing: "tier_5_25",
      capabilities: ["context_management", "total_tokens_reminder", "tool_loaded_text"],
    },
    {
      id: "claude-opus-4-6",
      family: "opus",
      display_name: "Opus 4.6",
      knowledge_cutoff: "May 2025",
      provider_ids: {
        first_party: "claude-opus-4-6",
        bedrock: "us.anthropic.claude-opus-4-6-v1",
        vertex: "claude-opus-4-6",
        foundry: "claude-opus-4-6",
        anthropic_aws: "claude-opus-4-6",
        anthropic_google_cloud: "claude-opus-4-6",
        mantle: null,
        gateway: "claude-opus-4-6",
      },
      eager_input_streaming: { vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_4_6_OPUS",
      fallback_3p: "claude-opus-4-5",
      context: {
        window: 200000,
        maximum_window: 1e6,
        supports_1m_beta: !0,
        supports_1m_suffix: !0,
      },
      max_output_tokens: { default: 64000, upper: 128000 },
      pricing: "tier_5_25",
      capabilities: [
        "effort",
        "max_effort",
        "adaptive_thinking",
        "context_management",
        "total_tokens_reminder",
        "tool_loaded_text",
      ],
      advisor_rank: 3,
    },
    {
      id: "claude-opus-4-7",
      family: "opus",
      display_name: "Opus 4.7",
      knowledge_cutoff: "January 2026",
      provider_ids: {
        first_party: "claude-opus-4-7",
        bedrock: "us.anthropic.claude-opus-4-7",
        vertex: "claude-opus-4-7",
        foundry: "claude-opus-4-7",
        anthropic_aws: "claude-opus-4-7",
        anthropic_google_cloud: "claude-opus-4-7",
        mantle: "anthropic.claude-opus-4-7",
        gateway: "claude-opus-4-7",
      },
      eager_input_streaming: { bedrock: !0, vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_4_7_OPUS",
      fallback_3p: "claude-opus-4-6",
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0, supports_1m_suffix: !0 },
      max_output_tokens: { default: 64000, upper: 128000 },
      pricing: "tier_5_25",
      capabilities: [
        "effort",
        "max_effort",
        "xhigh_effort",
        "adaptive_thinking",
        "context_management",
        "total_tokens_reminder",
        "tool_loaded_text",
      ],
      default_effort: "xhigh",
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 5,
    },
    {
      id: "claude-opus-4-8",
      family: "opus",
      display_name: "Opus 4.8",
      knowledge_cutoff: "January 2026",
      provider_ids: {
        first_party: "claude-opus-4-8",
        bedrock: "us.anthropic.claude-opus-4-8",
        vertex: "claude-opus-4-8",
        foundry: "claude-opus-4-8",
        anthropic_aws: "claude-opus-4-8",
        anthropic_google_cloud: "claude-opus-4-8",
        mantle: "anthropic.claude-opus-4-8",
        gateway: "claude-opus-4-8",
      },
      eager_input_streaming: { bedrock: !0, vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_4_8_OPUS",
      fallback_3p: "claude-opus-4-7",
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0, supports_1m_suffix: !0 },
      max_output_tokens: { default: 64000, upper: 128000 },
      pricing: "tier_5_25",
      capabilities: [
        "effort",
        "max_effort",
        "xhigh_effort",
        "adaptive_thinking",
        "mid_conv_tool_change",
        "context_management",
        "fast_mode",
        "lean_prompt",
        "total_tokens_reminder",
        "tool_loaded_text",
        "send_user_file_input_whole",
      ],
      default_effort: "high",
      effort_cost_index: { low: 0.72, medium: 0.9, high: 1, xhigh: 1.65, max: 1.88 },
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 5,
    },
    {
      id: "claude-opus-5",
      family: "opus",
      display_name: "Opus 5",
      knowledge_cutoff: "May 2026",
      provider_ids: {
        first_party: "claude-opus-5",
        bedrock: "us.anthropic.claude-opus-5",
        vertex: "claude-opus-5",
        foundry: "claude-opus-5",
        anthropic_aws: "claude-opus-5",
        anthropic_google_cloud: "claude-opus-5",
        mantle: "anthropic.claude-opus-5",
        gateway: "claude-opus-5",
      },
      eager_input_streaming: { bedrock: !0, vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_5_OPUS",
      fallback_3p: "claude-opus-4-8",
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0, supports_1m_suffix: !0 },
      max_output_tokens: { default: 64000, upper: 128000 },
      pricing: "tier_5_25",
      capabilities: [
        "effort",
        "max_effort",
        "xhigh_effort",
        "adaptive_thinking",
        "mid_conv_tool_change",
        "context_management",
        "thinking_disabled_effort_cap",
        "fast_mode",
        "lean_prompt",
        "refusal_fallback",
        "opus_5_prompt_bundle",
        "total_tokens_reminder",
        "tool_loaded_text",
        "send_user_file_input_whole",
      ],
      default_effort: "high",
      effort_cost_index: { low: 0.67, medium: 0.76, high: 1, xhigh: 1.6, max: 1.7 },
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 7,
    },
    {
      id: "claude-opus-5-5",
      family: "opus",
      display_name: "Opus 5.5",
      knowledge_cutoff: "June 2026",
      provider_ids: {
        first_party: "claude-opus-5-5",
        bedrock: "us.anthropic.claude-opus-5-5",
        vertex: "claude-opus-5-5",
        foundry: "claude-opus-5-5",
        anthropic_aws: "claude-opus-5-5",
        anthropic_google_cloud: "claude-opus-5-5",
        mantle: "anthropic.claude-opus-5-5",
        gateway: "claude-opus-5-5",
      },
      eager_input_streaming: { bedrock: !0, vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_5_5_OPUS",
      fallback_3p: "claude-opus-5",
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0, supports_1m_suffix: !0 },
      max_output_tokens: { default: 128000, upper: 128000 },
      pricing: "tier_4_20_cache_read_0_20",
      capabilities: [
        "effort",
        "max_effort",
        "xhigh_effort",
        "adaptive_thinking",
        "rejects_disabled_thinking",
        "mid_conv_tool_change",
        "per_turn_effort",
        "per_turn_timing",
        "context_management",
        "fast_mode",
        "lean_prompt",
        "refusal_fallback",
        "opus_5_5_prompt_bundle",
        "tool_loaded_text",
      ],
      default_effort: "medium",
      effort_cost_index: { low: 0.48, medium: 0.66, high: 1, xhigh: 1.66, max: 3.44 },
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 7,
    },
    {
      id: "claude-fable-5",
      family: "fable",
      display_name: "Fable 5",
      knowledge_cutoff: "January 2026",
      provider_ids: {
        first_party: "claude-fable-5",
        bedrock: "us.anthropic.claude-fable-5",
        vertex: "claude-fable-5",
        foundry: "claude-fable-5",
        anthropic_aws: "claude-fable-5",
        anthropic_google_cloud: "claude-fable-5",
        mantle: "anthropic.claude-fable-5",
        gateway: "claude-fable-5",
      },
      eager_input_streaming: { bedrock: !0, vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_FABLE_5",
      fallback_3p: "claude-opus-5-5",
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0 },
      max_output_tokens: { default: 64000, upper: 128000 },
      pricing: "tier_10_50",
      capabilities: [
        "effort",
        "max_effort",
        "xhigh_effort",
        "adaptive_thinking",
        "rejects_disabled_thinking",
        "mid_conv_tool_change",
        "context_management",
        "lean_prompt",
        "fable_5_mitigations",
        "refusal_fallback",
        "total_tokens_reminder",
        "tool_loaded_text",
      ],
      default_effort: "high",
      effort_cost_index: { low: 0.6, medium: 0.77, high: 1, xhigh: 1.74, max: 1.91 },
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 8,
    },
    {
      id: "claude-fable-5-1",
      family: "fable",
      display_name: "Fable 5.1",
      knowledge_cutoff: "June 2026",
      provider_ids: {
        first_party: "claude-fable-5-1",
        bedrock: "us.anthropic.claude-fable-5-1",
        vertex: "claude-fable-5-1",
        foundry: "claude-fable-5-1",
        anthropic_aws: "claude-fable-5-1",
        anthropic_google_cloud: "claude-fable-5-1",
        mantle: "anthropic.claude-fable-5-1",
        gateway: "claude-fable-5-1",
      },
      eager_input_streaming: { bedrock: !0, vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_FABLE_5_1",
      fallback_3p: "claude-fable-5",
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0 },
      max_output_tokens: { default: 64000, upper: 128000 },
      pricing: "tier_10_50_cache_read_0_25",
      capabilities: [
        "effort",
        "max_effort",
        "xhigh_effort",
        "adaptive_thinking",
        "rejects_disabled_thinking",
        "mid_conv_tool_change",
        "per_turn_effort",
        "per_turn_timing",
        "context_management",
        "lean_prompt",
        "fable_5_mitigations",
        "refusal_fallback",
        "fable_5_1_prompt_bundle",
        "total_tokens_reminder",
        "tool_loaded_text",
      ],
      default_effort: "high",
      effort_cost_index: { low: 0.75, medium: 0.86, high: 1, xhigh: 1.38, max: 1.74 },
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 9,
    },
    {
      id: "claude-fable-5-2",
      family: "fable",
      display_name: "Fable 5.2",
      knowledge_cutoff: "June 2026",
      provider_ids: {
        first_party: "claude-fable-5-2",
        bedrock: "us.anthropic.claude-fable-5-2",
        vertex: "claude-fable-5-2",
        foundry: "claude-fable-5-2",
        anthropic_aws: "claude-fable-5-2",
        anthropic_google_cloud: "claude-fable-5-2",
        mantle: "anthropic.claude-fable-5-2",
        gateway: "claude-fable-5-2",
      },
      eager_input_streaming: { bedrock: !0, vertex: !0 },
      vertex_region_env_var: "VERTEX_REGION_CLAUDE_FABLE_5_2",
      fallback_3p: "claude-fable-5-1",
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0 },
      max_output_tokens: { default: 128000, upper: 128000 },
      pricing: "tier_8_40_cache_read_0_20",
      capabilities: [
        "effort",
        "max_effort",
        "xhigh_effort",
        "adaptive_thinking",
        "rejects_disabled_thinking",
        "mid_conv_tool_change",
        "per_turn_effort",
        "per_turn_timing",
        "context_management",
        "fast_mode",
        "vertex_fast_mode",
        "lean_prompt",
        "script_output_cost",
        "refusal_fallback",
        "org_locked_thinking",
        "fable_5_2_prompt_bundle",
      ],
      default_effort: "medium",
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 10,
    },
    {
      id: "claude-mythos-5",
      family: "mythos",
      display_name: "Mythos 5",
      knowledge_cutoff: "January 2026",
      provider_ids: {
        first_party: "claude-mythos-5",
        bedrock: null,
        vertex: null,
        foundry: null,
        anthropic_aws: null,
        anthropic_google_cloud: null,
        mantle: null,
        gateway: null,
      },
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0 },
      max_output_tokens: { default: 64000, upper: 128000 },
      pricing: "tier_10_50",
      capabilities: ["total_tokens_reminder", "tool_loaded_text"],
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 8,
    },
    {
      id: "claude-mythos-5-1",
      family: "mythos",
      display_name: "Mythos 5.1",
      knowledge_cutoff: "June 2026",
      provider_ids: {
        first_party: "claude-mythos-5-1",
        bedrock: null,
        vertex: null,
        foundry: null,
        anthropic_aws: null,
        anthropic_google_cloud: null,
        mantle: null,
        gateway: null,
      },
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0 },
      max_output_tokens: { default: 64000, upper: 128000 },
      pricing: "tier_10_50_cache_read_0_25",
      capabilities: [
        "effort",
        "max_effort",
        "xhigh_effort",
        "adaptive_thinking",
        "rejects_disabled_thinking",
        "mid_conv_tool_change",
        "per_turn_timing",
        "context_management",
        "lean_prompt",
        "fable_5_mitigations",
        "fable_5_1_prompt_bundle",
        "total_tokens_reminder",
        "tool_loaded_text",
      ],
      default_effort: "high",
      effort_cost_index: { low: 0.75, medium: 0.86, high: 1, xhigh: 1.38, max: 1.74 },
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 9,
    },
    {
      id: "claude-mythos-5-2",
      family: "mythos",
      display_name: "Mythos 5.2",
      knowledge_cutoff: "June 2026",
      provider_ids: {
        first_party: "claude-mythos-5-2",
        bedrock: null,
        vertex: null,
        foundry: null,
        anthropic_aws: null,
        anthropic_google_cloud: null,
        mantle: null,
        gateway: null,
      },
      context: { window: 1e6, native_1m: !0, supports_1m_beta: !0 },
      max_output_tokens: { default: 128000, upper: 128000 },
      pricing: "tier_8_40_cache_read_0_20",
      capabilities: [
        "effort",
        "max_effort",
        "xhigh_effort",
        "adaptive_thinking",
        "rejects_disabled_thinking",
        "mid_conv_tool_change",
        "per_turn_effort",
        "per_turn_timing",
        "context_management",
        "fast_mode",
        "vertex_fast_mode",
        "lean_prompt",
        "org_locked_thinking",
        "fable_5_2_prompt_bundle",
      ],
      default_effort: "medium",
      image_limits: { maxWidth: 2576, maxHeight: 2576, maxImageTokens: 4784 },
      advisor_rank: 10,
    },
  ],
  aliases: {
    opus: {
      default: "claude-opus-5-5",
      per_provider: {
        bedrock: "claude-opus-5-5",
        vertex: "claude-opus-5-5",
        foundry: "claude-opus-5-5",
        mantle: "claude-opus-5-5",
        anthropic_aws: "claude-opus-5-5",
        gateway: "claude-opus-4-7",
      },
    },
    sonnet: {
      default: "claude-sonnet-5-5",
      per_provider: {
        bedrock: "claude-sonnet-4-5",
        vertex: "claude-sonnet-5-5",
        foundry: "claude-sonnet-5-5",
        mantle: "claude-sonnet-5",
        anthropic_aws: "claude-sonnet-4-6",
        gateway: "claude-sonnet-4-6",
      },
    },
    haiku: {
      default: "claude-haiku-5-5",
      per_provider: {
        bedrock: "claude-haiku-4-5",
        vertex: "claude-haiku-4-5",
        foundry: "claude-haiku-4-5",
        mantle: "claude-haiku-4-5",
        anthropic_aws: "claude-haiku-4-5",
        anthropic_google_cloud: "claude-haiku-4-5",
        gateway: "claude-haiku-4-5",
      },
    },
    fable: { default: "claude-fable-5-2", per_provider: { gateway: "claude-fable-5" } },
  },
  defaults: {},
  best: "opus",
  latest_per_family: {
    fable: "claude-fable-5-2",
    opus: "claude-opus-5-5",
    sonnet: "claude-sonnet-5-5",
    haiku: "claude-haiku-5-5",
  },
  alias_migration: {},
};
function O() {
  return {
    bakedCatalog: void 0,
    canonicalNameMemo: new Map(),
    compiledModelMemo: new Map(),
    mainLoopCanonical: void 0,
    servedCapabilityLookup: void 0,
    clientDataCapabilityLookup: void 0,
    mainLoopCanonicalName: void 0,
    modelKnowledge: void 0,
  };
}
var c;
function sI() {
  if (c === void 0) c = O();
  return c;
}
var D = f(() =>
    u({
      first_party: o(),
      bedrock: o().nullish(),
      vertex: o().nullish(),
      foundry: o().nullish(),
      anthropic_aws: o().nullish(),
      anthropic_google_cloud: o().nullish(),
      mantle: o().nullish(),
      gateway: o().nullish(),
    }).loose(),
  ),
  w = f(() =>
    u({
      input: T(),
      output: T(),
      cache_write_5m: T().optional(),
      cache_write_1h: T().optional(),
      cache_read: T().optional(),
      web_search: T().optional(),
      long_prompt: u({
        above_prompt_tokens: T().int().positive(),
        input: T(),
        output: T(),
        cache_write_5m: T().optional(),
        cache_write_1h: T().optional(),
        cache_read: T().optional(),
      })
        .loose()
        .optional(),
    }).loose(),
  ),
  L = f(() =>
    u({
      id: o(),
      family: o(),
      display_name: o(),
      slogan: o().optional(),
      knowledge_cutoff: o().optional(),
      provider_ids: D(),
      eager_input_streaming: u({ bedrock: x(!0).optional(), vertex: x(!0).optional() })
        .loose()
        .optional(),
      vertex_region_env_var: o().optional(),
      fallback_3p: o().optional(),
      context: u({
        window: T(),
        maximum_window: T().optional(),
        native_1m: M().optional(),
        supports_1m_beta: M().optional(),
        clamp_long_context_without_beta: M().optional(),
        supports_1m_suffix: M().optional(),
      })
        .loose()
        .optional(),
      max_output_tokens: u({ default: T(), upper: T() }).loose().optional(),
      pricing: pt([o(), w()]).optional(),
      capabilities: I(o()).default([]),
      default_effort: j(["low", "medium", "high", "xhigh", "max"]).optional(),
      effort_cost_index: u({
        low: T().positive().optional(),
        medium: T().positive().optional(),
        high: T().positive().optional(),
        xhigh: T().positive().optional(),
        max: T().positive().optional(),
      })
        .loose()
        .optional(),
      image_limits: u({
        maxWidth: T().optional(),
        maxHeight: T().optional(),
        maxImageTokens: T().optional(),
        maxBase64Size: T().optional(),
      })
        .loose()
        .optional(),
      advisor_rank: T().optional(),
      fallback_chain: I(o()).optional(),
      picker: u({
        section: j(["main", "overflow", "deprecated"]).optional(),
        badge: o().optional(),
        disabled_reason: o().optional(),
        tiers: I(o()).optional(),
      })
        .loose()
        .optional(),
      deprecation: u({ retirement_dates: Te(o(), o()).optional(), remapped_to: o().optional() })
        .loose()
        .optional(),
      min_cli_version: o().optional(),
    }).loose(),
  ),
  N = f(() => u({ default: o(), per_provider: Te(o(), o()).optional() }).loose()),
  re = f(() =>
    u({
      schema_version: T(),
      pricing_tiers: Te(o(), w()).default({}),
      models: I(L()),
      aliases: Te(o(), N()).default({}),
      defaults: Te(o(), o()).default({}),
      best: o().optional(),
      latest_per_family: Te(o(), o()).default({}),
      alias_migration: Te(o(), o()).default({}),
    }).loose(),
  );
function U(e) {
  let t = new Map(),
    a = new Map();
  for (let n of e.models) {
    t.set(n.id, n);
    for (let r of Object.values(n.provider_ids)) {
      if (typeof r !== "string") continue;
      let d = r.toLowerCase(),
        l = a.get(d);
      if (l !== void 0 && l !== n.id)
        throw Error("model catalog: provider id collision across distinct entries");
      a.set(d, n.id);
    }
  }
  return { catalog: e, entriesById: t, catalogIdByProviderId: a };
}
function m() {
  let e = sI();
  if (e.bakedCatalog === void 0) e.bakedCatalog = U(vsi);
  return e.bakedCatalog;
}
function dXe() {
  return m().catalog;
}
var yae = dXe;
function _ae(e) {
  return m().catalogIdByProviderId.get(e.toLowerCase());
}
function Dc(e) {
  return m().entriesById.get(e);
}
function dEd(e) {
  let t = e.pricing;
  if (typeof t !== "string") return t;
  let a = yae().pricing_tiers;
  return Object.hasOwn(a, t) ? a[t] : void 0;
}
var HFa = [
  "effort",
  "max_effort",
  "xhigh_effort",
  "adaptive_thinking",
  "rejects_disabled_thinking",
  "thinking_disabled_effort_cap",
  "mid_conv_system",
  "mid_conv_tool_change",
  "per_turn_effort",
  "per_turn_timing",
  "context_management",
  "fast_mode",
  "vertex_fast_mode",
  "lean_prompt",
  "fable_5_mitigations",
  "refusal_fallback",
  "no_refusal_fallback",
  "opus_5_prompt_bundle",
  "fable_5_1_prompt_bundle",
  "opus_5_5_prompt_bundle",
  "fable_5_2_prompt_bundle",
  "no_summary_scratchpad",
  "thrifty_sonic",
  "turn_updates",
  "bash_output_audience_note",
  "silent_turn_reminder",
  "timed_silent_turn_reminder",
  "ephemeral_silent_turn_reminder",
  "every_batch_silent_turn_reminder",
  "thinking_display_updates",
  "quizzical_shore",
  "amber_astrolabe",
  "bison_cairn",
  "larch_cistern",
  "haiku_5_5_early_stopping_guidance",
  "original_games_guidance",
  "finishing_work_guidance",
  "memory_guidance",
  "org_locked_thinking",
  "elapsed_time_reminder",
  "script_output_cost",
  "total_tokens_reminder",
  "tool_loaded_text",
  "bash_edit_diff",
  "refusal_retry_accepts_stop",
  "refusal_retry_spares_bio_llm",
  "send_user_file_input_whole",
];
function cEd(e) {
  sI().servedCapabilityLookup = e;
}
function uEd(e, t) {
  (sI().clientDataCapabilityLookup = e), (sI().mainLoopCanonicalName = t);
}
function iR(e, t, a, n) {
  return KZr(t, e, a, n) ?? E(e, t, a);
}
function KZr(e, t, a, n) {
  return iXo(e, t) ?? n ?? sI().clientDataCapabilityLookup?.(e, t, a);
}
function VZr(e, t, a) {
  return E(e, t, a) === !0 ? !0 : void 0;
}
function E(e, t, a) {
  return sI().servedCapabilityLookup?.(t, [a, g(e)]) ?? (NFa(e, t) ? !0 : void 0);
}
function NFa(e, t) {
  return Dc(g(e))?.capabilities.includes(t);
}
function iXo(e, t) {
  let a = FFa(t).get(e);
  return e === "per_turn_effort" && a === !0 && sI().mainLoopCanonicalName?.() !== t ? void 0 : a;
}
function FFa(e) {
  let t = new Map(),
    a = s.CLAUDE_CODE_MODEL_CAPABILITIES;
  if (a === void 0) return t;
  let n = g(e);
  for (let r of a.split(";")) {
    let d = r.indexOf("=");
    if (d !== -1) {
      let l = r.slice(0, d).trim();
      if (l === "") continue;
      if (!(l.endsWith("*") ? n.startsWith(l.slice(0, -1)) : n === l)) continue;
    }
    for (let l of (d === -1 ? r : r.slice(d + 1)).split(",")) {
      let _ = l.trim(),
        C = !_.startsWith("-");
      t.set(C ? _ : _.slice(1), C);
    }
  }
  return t;
}
function g(e) {
  return e.replace(/\[1m\]/gi, "");
}
function UKe(e, t) {
  let a = yae().aliases,
    n = Object.hasOwn(a, e) ? a[e] : void 0;
  if (!n) return;
  let r = n.per_provider;
  return (r && Object.hasOwn(r, t) ? r[t] : void 0) ?? n.default;
}
function qZr(e) {
  let t = UKe(e, "first_party"),
    a = t === void 0 ? void 0 : Dc(t);
  if (a === void 0)
    throw Error("model-catalog.json: every aliases entry must name a models[] entry");
  return a.provider_ids.first_party;
}
var B = {
  "claude-3-5-haiku": "haiku35",
  "claude-haiku-4-5": "haiku45",
  "claude-haiku-5-5": "haiku55",
  "claude-3-5-sonnet": "sonnet35",
  "claude-3-7-sonnet": "sonnet37",
  "claude-sonnet-4-0": "sonnet40",
  "claude-sonnet-4-5": "sonnet45",
  "claude-sonnet-4-6": "sonnet46",
  "claude-sonnet-5": "sonnet5",
  "claude-sonnet-5-5": "sonnet55",
  "claude-opus-4-0": "opus40",
  "claude-opus-4-1": "opus41",
  "claude-opus-4-5": "opus45",
  "claude-opus-4-6": "opus46",
  "claude-opus-4-7": "opus47",
  "claude-opus-4-8": "opus48",
  "claude-opus-5": "opus5",
  "claude-opus-5-5": "opus55",
  "claude-fable-5": "fable5",
  "claude-fable-5-1": "fable51",
  "claude-fable-5-2": "fable52",
};
function z(e) {
  let t = e.provider_ids,
    a = {
      firstParty: t.first_party,
      bedrock: t.bedrock ?? null,
      vertex: t.vertex ?? null,
      foundry: t.foundry ?? null,
      anthropicAws: t.anthropic_aws ?? null,
      anthropicGoogleCloud: t.anthropic_google_cloud ?? null,
      mantle: t.mantle ?? null,
      gateway: t.gateway ?? t.first_party,
    };
  if (e.eager_input_streaming) a.eagerInputStreaming = e.eager_input_streaming;
  return a;
}
function G() {
  let e = {};
  for (let [t, a] of Object.entries(B)) {
    let n = Dc(t);
    if (!n)
      throw new A(
        `model catalog missing entry for '${t}' (CATALOG_ID_TO_KEY key '${a}')`,
        "model catalog missing entry for CATALOG_ID_TO_KEY id",
      );
    e[a] = z(n);
  }
  return e;
}
var ai = G();
function i(e) {
  for (let t of ["bedrock", "vertex", "foundry", "anthropicAws"])
    if (e[t] === null)
      throw new A(
        `named CLAUDE_*_CONFIG export for '${e.firstParty}' has null ${t}`,
        "named model config export has null 3P provider id",
      );
  return e;
}
var ue = i(ai.haiku35),
  _e = i(ai.haiku45),
  ce = i(ai.sonnet35),
  pe = i(ai.sonnet37),
  fe = i(ai.sonnet40),
  me = i(ai.sonnet45),
  ge = i(ai.sonnet46),
  he = i(ai.sonnet5),
  ye = i(ai.opus40),
  be = i(ai.opus41),
  Ce = i(ai.opus45),
  xe = i(ai.opus46),
  we = i(ai.opus47),
  Ee = i(ai.opus48),
  ke = i(ai.opus5),
  YZr = i(ai.opus55),
  B0n = i(ai.fable5),
  fEd = i(ai.fable51),
  pEd = {
    firstParty: "claude-mythos-5",
    bedrock: "us.anthropic.claude-mythos-5",
    vertex: "claude-mythos-5",
    foundry: "claude-mythos-5",
    anthropicAws: "claude-mythos-5",
    anthropicGoogleCloud: "claude-mythos-5",
    mantle: "anthropic.claude-mythos-5",
    gateway: "claude-mythos-5",
    eagerInputStreaming: { bedrock: !0, vertex: !0 },
  },
  aXo = ["opus55", "opus5", "opus48", "opus47", "opus46", "opus45"],
  mEd = Object.values(ai).map((e) => e.firstParty),
  SW = Object.fromEntries(uc(ai).map((e) => [ai[e].firstParty, e]));
function Rz(e) {
  let t = e.toLowerCase();
  for (let a of Object.values(ai))
    for (let n of Object.values(a)) if (typeof n === "string" && n.toLowerCase() === t) return a;
  return null;
}
var gco = 600000;
function $Fa() {
  let e = Jn().providerCache.overturnedEntitlementDenies,
    t = Date.now();
  for (let [a, n] of e) if (t - n >= gco) e.delete(a);
}
function UFa() {
  return {
    validatedModels: new Set(),
    confirmedEntitlementDenies: new Map(),
    overturnedEntitlementDenies: new Map(),
    bedrockInferenceProfiles: void 0,
    settledBedrockInferenceProfiles: void 0,
    inferenceProfileBackingModels: new Map(),
    modelConfigs: new Map(),
    clientDataFetches: new Map(),
    clientDataReplacements: new WeakSet(),
    clientDataFetchesRunning: new Set(),
    servedMixRecipe: void 0,
    capabilityOverrides: new Map(),
    probeResults: new Map(),
    preconnectFired: !1,
    preconnectedAt: 0,
  };
}
function XZr() {
  return {
    allModelBetas: new Map(),
    modelBetas: new Map(),
    bedrockExtraBodyParamsBetas: new Map(),
    midConversationSystem: new Map(),
  };
}
function yco(e) {
  let { betas: t, betasCompiledOnly: a } = Jn();
  for (let n of [...Object.values(t), ...Object.values(a)])
    for (let r of [...n.keys()]) if (e(r)) n.delete(r);
}
function H() {
  return {
    providerCache: UFa(),
    fetchesClientData: !1,
    fetchedModelCosts: void 0,
    waitedForClientData: !1,
    includeUnsupportedModels: !1,
    sessionModelDenyReprobe: {
      reprobe: void 0,
      honoredModels: new Set(),
      contestedDenies: new Map(),
      refusedModels: new Set(),
      generation: 0,
      restricted: ze(),
    },
    betas: XZr(),
    betasCompiledOnly: XZr(),
    usageCreditsOnlyModelFlags: { fableBilling: null, planShare: null, planLists: new Map() },
    warnedEnforcementMessages: new Set(),
    resolvingBestModel: !1,
    modelCapabilitiesByCachePath: new Map(),
    gatewayModelsByCachePath: new Map(),
    modelCapabilitiesStorageV5: void 0,
    gatewayModelsStorageV5: void 0,
    servedCatalogByKey: new Map(),
    servedCatalogRefreshes: new Map(),
    servedCatalogSettledRefreshes: new WeakSet(),
    servedCatalogRefusal: void 0,
    servedCatalogAsked: !1,
    servedCatalogLooksForModels: new Map(),
    servedCatalogPostLoginRun: void 0,
    publishedCatalogByKey: new Map(),
    publishedCatalogRefreshes: new Map(),
    publishedCatalogSettledRefreshes: new WeakSet(),
    publishedCatalogFloorMarks: new Map(),
    publishedCatalogFloorRead: void 0,
    publishedCatalogFloorWrite: void 0,
    publishedRowNames: void 0,
    publishedDenyDocuments: [],
    clientDataUrl: {
      pending: void 0,
      document: void 0,
      linkKey: void 0,
      seatActs: {
        toolStepsOk: 0,
        toolStepsFailed: 0,
        taskMatched: !1,
        permissionPrompts: 0,
        allowedByCheck: 0,
        denied: 0,
        mode: void 0,
        resumed: 0,
        searchesWithSource: 0,
        searchLinks: new Set(),
        cited: !1,
        apiErrors: 0,
        shellDiffs: 0,
        reminders: 0,
        remindersAnswered: 0,
        countdowns: 0,
        window: 0,
        via: void 0,
        boot: void 0,
        box: !1,
        label: !1,
        hookTexts: 0,
        hookChars: 0,
        lineFlags: [],
        typedFlags: [],
        positional: 0,
        knownFlags: 0,
        otherFlags: 0,
        handed: void 0,
        compare: { same: "x", hooks: "x", launcher: "x" },
      },
      assumesFirstPartyBaseUrl: !1,
    },
    servedCatalogShadowStarted: !1,
    servedCatalogActive: void 0,
    servedCatalogMaskedIds: new Set(),
    servedCatalogMasksEveryId: !1,
    servedCatalogPublicIds: new Map(),
    servedCatalogMaskHydrated: !1,
    servedCatalogMaskHydration: void 0,
    servedCatalogMaskRetryAt: 0,
    servedCatalogPersistedMaskedIds: void 0,
    servedCatalogMaskWrite: void 0,
    servedRefusalNoticeReported: new Set(),
    servedNoticesRenewed: void 0,
    servedNoticesNext: void 0,
    servedCatalogRenewalNext: void 0,
    servedCatalogSuppressDepth: 0,
    readingRowClientSettings: !1,
    rowSettingsPerCatalog: new WeakMap(),
    rowSettingsReported: new Set(),
    publishedTextTrusted: new WeakSet(),
    servedCatalogDeactivatedRows: void 0,
    familySpellingVerdicts: new Map(),
    behavesAsMemo: void 0,
    publishedWireIds: void 0,
    unservedModelDrop: void 0,
    modelMix: void 0,
    servedCatalogOffBeforeAsking: void 0,
    catalogDecision: void 0,
    programBadgeRows: Br(void 0),
  };
}
var V = new Ue(() => H());
function Jn() {
  return V.of(F());
}
function Uue(e) {
  return process.env[e];
}
function Esi() {
  for (let e of Wb) if (Uue(e) && s[e]) return e;
  return null;
}
var iI = {
    bedrock: "Amazon Bedrock",
    vertex: "Google Vertex AI",
    foundry: "Microsoft Foundry",
    anthropicAws: "Claude Platform on AWS",
    anthropicGoogleCloud: "Claude Platform on Google Cloud",
    mantle: "Amazon Bedrock (Mantle)",
    gateway: "Cloud gateway",
  },
  moe = {
    bedrock: "CLAUDE_CODE_USE_BEDROCK",
    foundry: "CLAUDE_CODE_USE_FOUNDRY",
    anthropicAws: "CLAUDE_CODE_USE_ANTHROPIC_AWS",
    anthropicGoogleCloud: "CLAUDE_CODE_USE_ANTHROPIC_GOOGLE_CLOUD",
    mantle: "CLAUDE_CODE_USE_MANTLE",
    vertex: "CLAUDE_CODE_USE_VERTEX",
  };
function Tsi(e) {
  switch (e) {
    case "firstParty":
      return "anthropic";
    case "bedrock":
      return "bedrock";
    case "vertex":
      return "vertex";
    case "foundry":
      return "foundry";
    case "anthropicAws":
      return "anthropicAws";
    case "anthropicGoogleCloud":
      return "anthropicGoogleCloud";
    case "mantle":
      return "mantle";
    case "gateway":
      return "gateway";
  }
}
function W(e) {
  return e in iI;
}
function lXo(e) {
  switch (e) {
    case "anthropic":
      return "Anthropic API";
    case "customEndpoint":
      return "a custom endpoint (LLM gateway or proxy)";
    default:
      return W(e) ? iI[e] : e;
  }
}
function ve() {
  if (Kr() || Fut()) return "gateway";
  let e = Esi();
  if (Ufe(e)) return "gateway";
  switch (e) {
    case null:
      return "firstParty";
    case "CLAUDE_CODE_USE_BEDROCK":
      return "bedrock";
    case "CLAUDE_CODE_USE_FOUNDRY":
      return "foundry";
    case "CLAUDE_CODE_USE_ANTHROPIC_AWS":
      return "anthropicAws";
    case "CLAUDE_CODE_USE_ANTHROPIC_GOOGLE_CLOUD":
      return "anthropicGoogleCloud";
    case "CLAUDE_CODE_USE_MANTLE":
      return "mantle";
    case "CLAUDE_CODE_USE_VERTEX":
      return "vertex";
  }
}
function JZr() {
  return ve() !== "firstParty";
}
function YR() {
  return p(ve());
}
function Un() {
  return ve() === "firstParty";
}
function Asi() {
  return (
    Y(ve()) &&
    !s.CLAUDE_CODE_SKIP_BEDROCK_AUTH &&
    !s.CLAUDE_CODE_SKIP_VERTEX_AUTH &&
    !s.CLAUDE_CODE_SKIP_MANTLE_AUTH &&
    !s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST
  );
}
function Y(e) {
  switch (e) {
    case "bedrock":
    case "mantle":
    case "vertex":
      return !0;
    case "foundry":
    case "firstParty":
    case "anthropicAws":
    case "anthropicGoogleCloud":
    case "gateway":
      return !1;
  }
}
function Bue() {
  if (ve() === "bedrock" && s.CLAUDE_CODE_USE_MANTLE) return "mantle";
  return null;
}
function Xdt(e) {
  let t = Bue();
  return t ? `${iI[e]} + ${iI[t]}` : iI[e];
}
function X(e) {
  return e.startsWith("anthropic.") && !gxd(Kt(e));
}
function Hd(e) {
  if (e) {
    let t = Bue();
    if (t) {
      if (t === "mantle" && X(e)) return t;
      let a = ve(),
        n = Rz(e);
      if (n && n[a] === null && n[t] !== null) return t;
    }
  }
  return ve();
}
function Rh(e = ve()) {
  return e === "firstParty" || aI(e) || e === "gateway";
}
function aI(e = ve()) {
  return e === "anthropicAws" || e === "anthropicGoogleCloud";
}
function BFa(e) {
  switch (e) {
    case "firstParty":
    case "anthropicAws":
    case "anthropicGoogleCloud":
    case "foundry":
      return !0;
    case "bedrock":
    case "vertex":
    case "mantle":
    case "gateway":
      return !1;
  }
}
function BKe() {
  return Un();
}
function jue(e = ve()) {
  return e === "firstParty" || aI(e) || e === "foundry" || e === "mantle";
}
function Ls() {
  return ve() === "firstParty" && Sa();
}
function dXo() {
  let e = ve();
  return e === "firstParty" || (e === "anthropicAws" && s.ANTHROPIC_AWS_BASE_URL === void 0);
}
function Sa() {
  if (oV()) return !0;
  return _l();
}
function oV() {
  return s._CLAUDE_CODE_ASSUME_FIRST_PARTY_BASE_URL ?? Jn().clientDataUrl.assumesFirstPartyBaseUrl;
}
function _l() {
  let e = process.env.ANTHROPIC_BASE_URL;
  if (!e) return !0;
  return vc(e);
}
var ljt = [
  ...Wb,
  "CLAUDE_CODE_USE_GATEWAY",
  "ANTHROPIC_BASE_URL",
  "_CLAUDE_CODE_ASSUME_FIRST_PARTY_BASE_URL",
];
function rTt(e) {
  if (Wb.some((n) => iis[n].parse(e(n)) === !0)) return !0;
  let t = e("ANTHROPIC_BASE_URL");
  if (!t) return !1;
  return (
    !(
      L2a.parse(e("_CLAUDE_CODE_ASSUME_FIRST_PARTY_BASE_URL")) ??
      Jn().clientDataUrl.assumesFirstPartyBaseUrl
    ) && !vc(t)
  );
}
function jFa(e) {
  return H2a.parse(e("CLAUDE_CODE_USE_GATEWAY")) === !0;
}
function cXo() {
  return K() ? void 0 : !_l();
}
function M$e() {
  if (K()) return;
  let e = ve();
  return (
    e === "gateway" ||
    iIe() !== void 0 ||
    j0n(e, (t) => s[t]).some((t) => !t.variable.startsWith("AWS_ENDPOINT_URL"))
  );
}
function iIe() {
  let e = s.ANTHROPIC_BASE_URL;
  if (K() || ve() !== "firstParty" || !e || s.ANTHROPIC_UNIX_SOCKET !== void 0 || vc(e)) return;
  try {
    return new URL(e).host || void 0;
  } catch {
    return;
  }
}
function vc(e) {
  if (e === "https://api.anthropic.com") return !0;
  try {
    let t = new URL(e).host;
    return ["api.anthropic.com"].includes(t);
  } catch {
    return !1;
  }
}
var S = "[a-z]{2,4}(?:-[a-z]{2,5})?-[a-z]+-\\d+",
  h = "[a-z]+(?:-[a-z]+\\d+)?",
  y = "amazonaws\\.com|api\\.aws",
  b = [
    { regions: /^us-gov-/, domains: y },
    { regions: /^cn-/, domains: "amazonaws\\.com\\.cn" },
    { regions: /^eusc-/, domains: "amazonaws\\.eu" },
    { regions: /^us-iso-/, domains: "c2s\\.ic\\.gov" },
    { regions: /^us-isob-/, domains: "sc2s\\.sgov\\.gov" },
    { regions: /^eu-isoe-/, domains: "cloud\\.adc-e\\.uk" },
    { regions: /^us-isof-/, domains: "csp\\.hci\\.ic\\.gov" },
    { regions: /^[a-z]{2}-[a-z]+-\d+$/, domains: y },
  ],
  J = `(?:${b.map((e) => e.domains).join("|")})`,
  q = new RegExp(`\\.(?!us-gov-)${S}\\.(?:vpce\\.)?(?:${y})$`);
function G$d(e) {
  return b.findIndex(({ regions: t }) => t.test(e ?? ""));
}
function i5d(e) {
  let t = new URL(e).hostname.toLowerCase().replace(/\.$/, ""),
    a = G$d(/^(?:vpce-[a-z0-9-]+\.)?[a-z-]+\.([a-z0-9-]+)\./.exec(t)?.[1]),
    n = b[a]?.domains;
  return n !== void 0 && new RegExp(`\\.(?:${n})$`).test(t) ? a : -1;
}
function v(e) {
  return new RegExp(`^(?:vpce-[a-z0-9-]+\\.)?${e}(?:-fips)?\\.${S}\\.(?:vpce\\.)?${J}$`);
}
var P = {
  firstParty: void 0,
  gateway: void 0,
  bedrock: {
    variables: [
      { name: "ANTHROPIC_BEDROCK_BASE_URL" },
      { name: "AWS_ENDPOINT_URL_BEDROCK_RUNTIME" },
      { name: "AWS_ENDPOINT_URL_BEDROCK" },
      { name: "AWS_ENDPOINT_URL" },
    ],
    ownHost: v("bedrock(?:-runtime)?"),
  },
  mantle: {
    variables: [{ name: "ANTHROPIC_BEDROCK_MANTLE_BASE_URL" }],
    ownHost: v("bedrock-mantle"),
  },
  anthropicAws: {
    variables: [{ name: "ANTHROPIC_AWS_BASE_URL" }],
    ownHost: v("aws-external-anthropic"),
  },
  vertex: {
    variables: [{ name: "ANTHROPIC_VERTEX_BASE_URL" }],
    ownHost: new RegExp(
      `^(?:aiplatform|${h}-aiplatform|aiplatform\\.${h}\\.rep|[a-z0-9-]+\\.p)\\.googleapis\\.com$`,
    ),
  },
  anthropicGoogleCloud: {
    variables: [{ name: "ANTHROPIC_GOOGLE_CLOUD_BASE_URL" }],
    ownHost: new RegExp(`^(?:claude|claude\\.${h}\\.rep|[a-z0-9-]+\\.p)\\.googleapis\\.com$`),
  },
  foundry: {
    variables: [
      { name: "ANTHROPIC_FOUNDRY_BASE_URL" },
      { name: "ANTHROPIC_FOUNDRY_RESOURCE", urlOf: (e) => `https://${e}.services.ai.azure.com` },
    ],
    ownHost: /^[a-z0-9-]{2,64}\.(?:services\.ai|cognitiveservices|openai)\.azure\.(?:com|us|cn)$/,
  },
};
function djt(e) {
  return P[e]?.variables ?? [];
}
function j0n(e, t) {
  let a = [];
  for (let { name: n, urlOf: r } of djt(e)) {
    let d = t(n);
    if (!d) continue;
    let l = r === void 0 ? d : r(d),
      _ = hEd(e, l);
    if (_ !== "own") a.push({ variable: n, url: l, verdict: _ });
  }
  return a;
}
function hEd(e, t) {
  let a = P[e],
    n;
  try {
    n = new URL(t);
  } catch {
    return "unparsable";
  }
  let r = n.hostname.toLowerCase().replace(/\.$/, "");
  if (a === void 0 || !a.ownHost.test(r)) return "foreign";
  return n.protocol === "https:" ? "own" : "insecure";
}
function Csi(e, t) {
  return hEd(e, t) === "own";
}
function QZr() {
  let e = s.ANTHROPIC_BEDROCK_BASE_URL;
  if (e === void 0) return !0;
  return Csi("bedrock", e) && q.test(new URL(e).hostname.toLowerCase().replace(/\.$/, ""));
}
function uXo() {
  return Sa() || s.CLAUDE_CODE_PROPAGATE_TRACEPARENT;
}
export {
  vsi,
  sI,
  dXe,
  yae,
  _ae,
  Dc,
  dEd,
  HFa,
  cEd,
  uEd,
  iR,
  KZr,
  VZr,
  NFa,
  iXo,
  FFa,
  UKe,
  qZr,
  ai,
  YZr,
  B0n,
  fEd,
  pEd,
  aXo,
  mEd,
  SW,
  Rz,
  gco,
  $Fa,
  UFa,
  XZr,
  yco,
  Jn,
  Uue,
  Esi,
  iI,
  moe,
  Tsi,
  lXo,
  ve,
  JZr,
  YR,
  Un,
  Asi,
  Bue,
  Xdt,
  Hd,
  Rh,
  aI,
  BFa,
  BKe,
  jue,
  Ls,
  dXo,
  Sa,
  oV,
  _l,
  ljt,
  rTt,
  jFa,
  cXo,
  M$e,
  iIe,
  vc,
  G$d,
  i5d,
  djt,
  j0n,
  hEd,
  Csi,
  QZr,
  uXo,
};
