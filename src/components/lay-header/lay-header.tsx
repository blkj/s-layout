import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'lay-header',
  styleUrl: 'lay-header.css',
  shadow: true,
})
export class LayHeader {
  render() {
    return (
      <Host>
        <slot></slot>
      </Host>
    );
  }
}
