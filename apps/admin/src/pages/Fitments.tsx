import { Page, Card, Text } from '@shopify/polaris';

export default function Fitments() {
  return (
    <Page
      title="Fitments"
      backAction={{ content: 'Dashboard', url: '/' }}
    >
      <Card>
        <Text as="p" variant="bodyMd">
          Fitment management interface coming soon...
        </Text>
      </Card>
    </Page>
  );
}
