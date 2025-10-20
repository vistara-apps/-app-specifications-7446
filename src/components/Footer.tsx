import React from 'react'
import { ExternalLink, Github, Twitter } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-text-secondary/10 bg-surface/30 backdrop-blur-sm mt-16 sm:mt-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-4">AboreanFi Yield Vaults</h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              Automated yield optimization for ETH and PENGU on AboreanFi. 
              Maximize your returns with our self-compounding liquidity vaults.
            </p>
          </div>
          
          <div>
            <h4 className="text-md font-medium text-text-primary mb-3">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-text-secondary hover:text-primary transition-colors flex items-center">
                  Documentation <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
              <li>
                <a href="#" className="text-text-secondary hover:text-primary transition-colors flex items-center">
                  Audit Report <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
              <li>
                <a href="#" className="text-text-secondary hover:text-primary transition-colors flex items-center">
                  Risk Disclosure <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-md font-medium text-text-primary mb-3">Community</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-text-secondary hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-text-secondary hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-text-secondary/10 mt-8 pt-6 text-center text-sm text-text-secondary">
          © 2024 AboreanFi. Built on Abstract. All rights reserved.
        </div>
      </div>
    </footer>
  )
}