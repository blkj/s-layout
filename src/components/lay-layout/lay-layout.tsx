import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'lay-layout',
  styleUrl: 'lay-layout.css',
  shadow: true,
})
export class LayLayout {
  render() {
    return (
      <Host>
        <slot></slot>
      </Host>
    );
  }
}
