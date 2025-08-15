import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'lay-side',
  styleUrl: 'lay-side.css',
  shadow: true,
})
export class LaySide {
  render() {
    return (
      <Host>
        <slot></slot>
      </Host>
    );
  }
}
