import { Page, Layout, Card, Text, BlockStack, InlineGrid, Button } from '@shopify/polaris';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <Page title="EvolveShopify Admin Dashboard">
      <Layout>
        <Layout.Section>
          <BlockStack gap="400">
            <Card>
              <BlockStack gap="200">
                <Text as="h2" variant="headingMd">
                  Welcome to EvolveShopify
                </Text>
                <Text as="p" variant="bodyMd">
                  Manage vehicle fitment data for your products with ease.
                </Text>
              </BlockStack>
            </Card>

            <InlineGrid columns={2} gap="400">
              <Card>
                <BlockStack gap="200">
                  <Text as="h3" variant="headingMd">
                    Products
                  </Text>
                  <Text as="p" variant="bodyMd">
                    Manage product catalog and fitment assignments
                  </Text>
                  <Button onClick={() => navigate('/products')}>
                    Manage Products
                  </Button>
                </BlockStack>
              </Card>

              <Card>
                <BlockStack gap="200">
                  <Text as="h3" variant="headingMd">
                    Vehicles
                  </Text>
                  <Text as="p" variant="bodyMd">
                    Browse and manage vehicle database
                  </Text>
                  <Button onClick={() => navigate('/vehicles')}>
                    Manage Vehicles
                  </Button>
                </BlockStack>
              </Card>

              <Card>
                <BlockStack gap="200">
                  <Text as="h3" variant="headingMd">
                    Fitments
                  </Text>
                  <Text as="p" variant="bodyMd">
                    Create and edit product fitment data
                  </Text>
                  <Button onClick={() => navigate('/fitments')}>
                    Manage Fitments
                  </Button>
                </BlockStack>
              </Card>

              <Card>
                <BlockStack gap="200">
                  <Text as="h3" variant="headingMd">
                    Import Data
                  </Text>
                  <Text as="p" variant="bodyMd">
                    Bulk import vehicles and fitment data
                  </Text>
                  <Button onClick={() => navigate('/import')}>
                    Import Data
                  </Button>
                </BlockStack>
              </Card>
            </InlineGrid>
          </BlockStack>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
