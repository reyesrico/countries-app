import React from 'react';

type WithLoadingProps = {
  isLoading: boolean;
  [key: string]: any;
}

const withLoading = (Component: React.ComponentType<any>) => {
  return ({ forceLoading, ...props }: WithLoadingProps) => {
    if (forceLoading) {
      return <p>Loading...</p>;
    }
    return <Component {...props} />;
  }
}

export default withLoading;
