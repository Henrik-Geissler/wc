import { Component, Prop } from '@stencil/core';
import { format } from '../../../utils/utils';

/** 
 * My Component
 * @description My Component is a component that displays a message
 * @example
 * <lux-component first="John" last="Doe">
 *   <span slot="middle">middle</span>
 * </lux-component>
 * @example
 * <lux-component first="John" last="Doe" />
 * @slot middle - The middle slot
 * @experimental
 */
@Component({
  tag: 'lux-component',
  styleUrl: 'lux-component.css',
  shadow: true,
})
export class MyComponent {
  /**
   * The first name
   */
  @Prop() first: string;

  /**
   * The middle name
   * @deprecated Use the slot instead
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
    return <div><slot>default</slot> powered<slot name="middle"> middle </slot> by <b>lux</b> {this.getText()}</div>;
  }
}
