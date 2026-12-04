export interface SidebarMenu{
    title:string,
    icon:string,
    route?:string,
    expanded?:boolean,
    children?:SidebarMenu[]
}