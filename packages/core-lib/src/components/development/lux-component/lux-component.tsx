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
 * //(at)experimental
 * //(at)internal literally removes the component from the docs
 * //(at)deprecated
 * @categary Development (overrides folder name)
 * @tags Development idk tbd
 * @since 0.0.1
 * @support https://www.john-doe.com/support
 * @contributors John Doe, Jane Doe 
 */
@Component({
  tag: 'lux-component',
  styleUrl: 'lux-component.css',
  shadow: true,
})
export class LuxComponent {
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
