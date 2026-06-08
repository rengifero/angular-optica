import { ApplicationConfig, inject } from '@angular/core';
import { ApolloClientOptions, ApolloLink, InMemoryCache } from '@apollo/client/core';
import { Apollo, APOLLO_OPTIONS } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';

const uri = 'wss://creative-worm-31.hasura.app/v1/graphql'; // <-- add the URL of the GraphQL server here
//const uri = 'localhost:3000/graphql'; // <-- add the URL of the GraphQL server here

export function apolloOptionsFactory(): ApolloClientOptions<any> {
  const httpLink = inject(HttpLink);

  const http = httpLink.create({ uri });
  const authLink = new ApolloLink((operation, forward) => {
    // Use the setContext method to set the HTTP headers.
    operation.setContext({
      headers: {
        'x-hasura-admin-secret': `yolB4lq42HzQ3jzawkJSwx6W9kTB73xTiRBNaQKvxeYP7r1OYPfjJaMTGpfyxvo0`,
      },
    });

    // Call the next link in the middleware chain.
    return forward(operation);
  });

  return {
    link: authLink.concat(http),
    cache: new InMemoryCache(),
  };
}

export const graphqlProvider: ApplicationConfig['providers'] = [
  Apollo,
  {
    provide: APOLLO_OPTIONS,
    useFactory: apolloOptionsFactory,
  },
];
