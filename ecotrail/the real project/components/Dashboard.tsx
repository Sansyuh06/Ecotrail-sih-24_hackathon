// components/Dashboard.tsx

import React from 'react';
import { BarChart, Battery, Bell, Cloud, Flame } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TreePine } from 'lucide-react';
import Link from 'next/link';
import { Sidebar, SidebarBody, SidebarLink } from  '@/components/ui/sidebar' // Adjust import path as needed
import { IconHome, IconSettings, IconReport, IconUser, IconLogout } from '@tabler/icons-react'; // Example icons
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


// Define sidebar links
const links = [
  { label: 'Profile', href: '/profile', icon: <IconUser /> },  // Profile link added first
  { label: 'Dashboard', href: '/', icon: <IconHome /> },
  { label: 'Reports', href: '/reports', icon: <IconReport /> },
  { label: 'Settings', href: '/settings', icon: <IconSettings /> },
  { label: 'Logout', href: '/logout', icon: <IconLogout /> }, // Logout link added last
];

const Dashboard: React.FC = () => {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar>
        <SidebarBody className=" dark:bg-neutral-800">
          {links.map((link, index) => (
            <SidebarLink key={index} link={link} />
          ))}
        </SidebarBody>
       
      </Sidebar>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-h-screen bg-background">
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-14 items-center">
            <div className="mr-4 hidden md:flex">
              <Link className="flex items-center justify-center" href="#">
                <TreePine className="h-6 w-6" />
                <span style={{ color: 'green' }} className="ml-2 text-xl font-bold">EcoTrail</span>
              </Link>
            </div>
            <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
              <nav className="flex items-center space-x-6">
                <Button variant="ghost">Export Data</Button>
              </nav>
            </div>
          </div>
        </header>

        <main className="flex-1 py-6 px-4 md:px-6">
          {/* Grid of Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Current Emission</CardTitle>
                <Cloud className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2,345 tons</div>
                <p className="text-xs text-muted-foreground">+20.1% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Methane Level</CardTitle>
                <Flame className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,234 ppm</div>
                <p className="text-xs text-muted-foreground">-5.2% from last week</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Energy Efficiency</CardTitle>
                <Battery className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">78%</div>
                <p className="text-xs text-muted-foreground">+2.5% from yesterday</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Air Quality Index</CardTitle>
                <Cloud className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Good</div>
                <p className="text-xs text-muted-foreground">AQI: 42</p>
              </CardContent>
            </Card>
          </div>

          {/* Additional Sections */}
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Emission Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                  {/* Replace with actual chart */}
                  <BarChart className="h-16 w-16" />
                  <span className="ml-2">Chart placeholder</span>
                </div>
              </CardContent>
            </Card>
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Emission Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-[120px] text-sm font-medium">Coal Extraction</div>
                    <div className="flex-1">
                      <div className="h-2 w-full bg-muted">
                        <div className="h-full bg-primary" style={{ width: '45%' }} />
                      </div>
                    </div>
                    <div className="w-[60px] text-right text-sm font-medium">45%</div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-[120px] text-sm font-medium">Transportation</div>
                    <div className="flex-1">
                      <div className="h-2 w-full bg-muted">
                        <div className="h-full bg-primary" style={{ width: '30%' }} />
                      </div>
                    </div>
                    <div className="w-[60px] text-right text-sm font-medium">30%</div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-[120px] text-sm font-medium">Processing</div>
                    <div className="flex-1">
                      <div className="h-2 w-full bg-muted">
                        <div className="h-full bg-primary" style={{ width: '25%' }} />
                      </div>
                    </div>
                    <div className="w-[60px] text-right text-sm font-medium">25%</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Alerts */}
          <div className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Bell className="h-4 w-4 mr-2 text-yellow-500" />
                    <span className="text-sm">High methane levels detected in Sector B</span>
                    <span className="ml-auto text-xs text-muted-foreground">2 hours ago</span>
                  </div>
                  <div className="flex items-center">
                    <Bell className="h-4 w-4 mr-2 text-green-500" />
                    <span className="text-sm">CO2 emissions back to normal levels</span>
                    <span className="ml-auto text-xs text-muted-foreground">1 day ago</span>
                  </div>
                  <div className="flex items-center">
                    <Bell className="h-4 w-4 mr-2 text-red-500" />
                    <span className="text-sm">Critical: Air quality deteriorating in residential area</span>
                    <span className="ml-auto text-xs text-muted-foreground">2 days ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>

        <footer className="py-6 md:px-8 md:py-0">
          <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
            <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
              © 2023 EcoTrail. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
