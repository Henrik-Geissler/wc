import { Component, Prop } from '@stencil/core';
import { format } from '../../../utils/utils';

@Component({
  tag: 'lux-other-component',
  styleUrl: 'lux-other-component.css',
  shadow: true,
})
export class LuxOtherComponent {
  /**
   * The first name
   */
  @Prop() first: string;

  /**
   * The middle name
   */
  @Prop() middle: string;

  /**
   * The last name
   */
  @Prop() last: string;

  private getText(): string {
    return format(this.first, this.middle, this.last);
  }

  render() {
    return <div>powered by lux, {this.getText()}</div>;
  }
}
