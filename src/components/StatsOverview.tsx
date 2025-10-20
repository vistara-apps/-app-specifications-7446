import React from 'react'
import { TrendingUp, DollarSign, Users, Zap } from 'lucide-react'
import { DataDisplay } from './ui/DataDisplay'

export function StatsOverview() {
  const stats = [
    {
      icon: DollarSign,
      label: 'Total Value Locked',
      value: '$2.4M',
      variant: 'currency' as const,
      trend: '+12.3%'
    },
    {
      icon: TrendingUp,
      label: 'Average APY',
      value: '24.7%',
      variant: 'percentage' as const,
      trend: '+2.1%'
    },
    {
      icon: Users,
      label: 'Active Users',
      value: '1,247',
      variant: 'value' as const,
      trend: '+8.9%'
    },
    {
      icon: Zap,
      label: 'Compounds Today',
      value: '89',
      variant: 'value' as const,
      trend: '+15.2%'
    }
  ]

  return (
    <section className="space-y-6">
      <div className="text-center sm:text-left">
        <h2 className="text-xl sm:text-2xl font-bold text-text-primary mb-2">
          Protocol Overview
        </h2>
        <p className="text-text-secondary">
          Real-time metrics from the AboreanFi ecosystem
        </p>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="glass-card p-4 sm:p-6 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
              <span className="text-xs sm:text-sm text-success font-medium">{stat.trend}</span>
            </div>
            
            <DataDisplay
              value={stat.value}
              variant={stat.variant}
              className="text-lg sm:text-xl font-bold text-text-primary mb-1"
            />
            
            <p className="text-xs sm:text-sm text-text-secondary">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}