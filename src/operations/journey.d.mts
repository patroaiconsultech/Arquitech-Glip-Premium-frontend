export type ModuleTarget={name?:string;view?:string;route?:string;global?:string;note?:string};
export type JourneyGroup={id:string;title:string;description:string;items:ModuleTarget[]};
export const projectJourney:ReadonlyArray<JourneyGroup>;
export function projectModuleHref(projectId:string,item:ModuleTarget):string;
export function projectStatus(value:unknown):string;
export function formatProjectDate(value:unknown):string;
export function dashboardTaskNotice(data:any):string;
export function dashboardRowHref(row:any,kind:string):string|null;
