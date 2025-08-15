import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'lay-footer',
  styleUrl: 'lay-footer.css',
  shadow: true,
})
export class LayFooter {
  render() {
    return (
      <Host>
        <slot></slot>
      </Host>
    );
  }
}
