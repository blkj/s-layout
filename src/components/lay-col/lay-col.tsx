import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'lay-col',
  styleUrl: 'lay-col.css',
  shadow: true,
})
export class LayCol {
  render() {
    return (
      <Host>
        <slot></slot>
      </Host>
    );
  }
}
