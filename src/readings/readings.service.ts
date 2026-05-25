import { Injectable, OnModuleInit } from '@nestjs/common';
import { CosmosClient } from '@azure/cosmos';

@Injectable()
export class ReadingsService implements OnModuleInit {
  private container: any;

  async onModuleInit() {
    const client = new CosmosClient({
      endpoint: process.env.COSMOS_ENDPOINT!,
      key: process.env.COSMOS_KEY!,
    });

    this.container = client
      .database(process.env.COSMOS_DB!)
      .container(process.env.COSMOS_CONTAINER!);
  }

  async findAll() {
    const { resources } = await this.container.items
      .query('SELECT * FROM c ORDER BY c.timestamp DESC')
      .fetchAll();
    return resources;
  }

  async findByDevice(deviceId: string) {
    const { resources } = await this.container.items
      .query({
        query: 'SELECT * FROM c WHERE c.deviceId = @deviceId ORDER BY c.timestamp DESC',
        parameters: [{ name: '@deviceId', value: deviceId }],
      })
      .fetchAll();
    return resources;
  }

  async findLatest() {
    const { resources } = await this.container.items
      .query('SELECT * FROM c ORDER BY c.timestamp DESC OFFSET 0 LIMIT 10')
      .fetchAll();
    return resources;
  }
}