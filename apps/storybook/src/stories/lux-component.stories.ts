import type { Meta, StoryObj } from '@storybook/web-components';
//import { LuxComponent } from '@lux/core-lib';

const meta: Meta = {
  title: 'Components/json',
  component: 'lux-component',
  tags: ['autodocs'] // important in SB10
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => `<lux-component>Button</lux-component>`
};