'use client'

import React from 'react';
import ReportIncidentButton from '../incidents/ReportIncidentButton';

type WrapperProps = {
  children:  React.ReactNode,
  title?: string,
  description?: string
}

const PageWrapper = ({ children, title, description } : WrapperProps) => {
  return (
    <div className='relative w-full px-4 sm:px-6 lg:px-8 pt-6 lg:pt-10 pb-24'>
      <div className='w-full max-w-7xl mx-auto'>
        {(title || description) && (
          <div className='flex flex-col mb-6'>
            {title && <h1 className='font-bold text-2xl sm:text-2xl'>{title}</h1>}
            {description && (
              <p className='text-base sm:text-base text-muted-foreground'>{description}</p>
            )}
          </div>
        )}
        {children}
      </div>

      <ReportIncidentButton />
    </div>
  );
}

export default PageWrapper;