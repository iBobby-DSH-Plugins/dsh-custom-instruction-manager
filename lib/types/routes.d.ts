/**
 * The /api/skill-hub route family: full catalog (skills from the official
 * registry + discovery diagnostics), skill detail, new-skill scaffold, origin
 * collections, and upstream source tracking (check/sync/follow upstream
 * deletion into a restorable trash). Every route carries the host's
 * own `/api` trust fence (loopback, the listener's bind address, each
 * `--trusted-host` authority, then the browser session) — these endpoints
 * write files under the user's skill roots, so they must never be laxer than
 * the GUI around them (issue #17).
 *
 * 按域拆分后的聚合入口：各域 handler 在 ./routes/<domain>.ts，共享围栏在
 * ./routes/helpers.ts，节流/任务状态在 ./routes/route-state.ts。
 * 老 `from './routes.ts'`（makeRoutes + SkillHubRouteDeps）保持可用。
 */
import type { WebRoute } from '@deepseek-ai/dsh-host-webserver';
import { type SkillHubRouteDeps } from './routes/helpers.ts';
export type { SkillHubRouteDeps, SkillLookupLike } from './routes/helpers.ts';
/**
 * Build every /api/skill-hub route.
 * @param deps - skill registry view + sidecar store + trust fence.
 * @returns the exact-path routes plus the family's 404 catch-all.
 */
export declare function makeRoutes(deps: SkillHubRouteDeps): WebRoute[];
//# sourceMappingURL=routes.d.ts.map