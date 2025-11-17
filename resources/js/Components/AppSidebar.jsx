import React from 'react';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from './ui/sidebar';
import { Home, Inbox, Calendar, Search, Settings } from 'lucide-react';
import { Link, usePage } from '@inertiajs/react';

export default function AppSidebar() {
    const { url } = usePage();

    // Menu items.
    const items = [
        {
            title: 'Home',
            url: route('admin.dashboard'),
            icon: Home,
        },
        {
            title: 'Inbox',
            url: '#',
            icon: Inbox,
        },
        {
            title: 'Calendar',
            url: '#',
            icon: Calendar,
        },
        {
            title: 'Search',
            url: '#',
            icon: Search,
        },
        {
            title: 'Settings',
            url: '#',
            icon: Settings,
        },
    ];

    return (
        <Sidebar>
            <SidebarHeader />
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Application</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => {
                                const isActive =
                                    item.url === '#'
                                        ? false
                                        : new URL(item.url).pathname === url;
                                return (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            isActive={isActive}
                                            asChild
                                        >
                                            <Link href={item.url}>
                                                <item.icon className='h-4 w-4 mr-2' />
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    );
}
